from __future__ import annotations

import re
from pathlib import Path

import joblib
import nltk
from deep_translator import GoogleTranslator
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from langdetect import DetectorFactory, LangDetectException, detect

nltk.download("stopwords", quiet=True)
from nltk.corpus import stopwords

ROOT_DIR = Path(__file__).resolve().parents[1]
FRONTEND_DIST_DIR = ROOT_DIR / "frontend" / "dist"
MODEL_PATH = ROOT_DIR / "fake_news_model.pkl"
VECTORIZER_PATH = ROOT_DIR / "tfidf_vectorizer.pkl"
MIN_WORDS = 15
REAL_THRESHOLD = 0.60

DetectorFactory.seed = 0

STOP_WORDS = set(stopwords.words("english"))
MODEL = joblib.load(MODEL_PATH)
VECTORIZER = joblib.load(VECTORIZER_PATH)

LANGUAGE_NAMES = {
    "ar": "Arabic",
    "bn": "Bengali",
    "de": "German",
    "en": "English",
    "es": "Spanish",
    "fr": "French",
    "gu": "Gujarati",
    "hi": "Hindi",
    "it": "Italian",
    "ja": "Japanese",
    "ko": "Korean",
    "mr": "Marathi",
    "pa": "Punjabi",
    "pt": "Portuguese",
    "ru": "Russian",
    "ta": "Tamil",
    "te": "Telugu",
    "tr": "Turkish",
    "ur": "Urdu",
    "zh-cn": "Chinese (Simplified)",
    "zh-tw": "Chinese (Traditional)",
}


def clean_text(text: str) -> str:
    lowered = text.lower()
    no_urls = re.sub(r"http\S+", "", lowered)
    letters_only = re.sub(r"[^a-zA-Z ]", " ", no_urls)
    words = [word for word in letters_only.split() if word not in STOP_WORDS]
    return " ".join(words)


def infer_language_from_script(text: str) -> str:
    if any("\u0900" <= char <= "\u097F" for char in text):
        return "hi"
    return "unknown"


def detect_language(text: str) -> str:
    try:
        return detect(text)
    except LangDetectException:
        return infer_language_from_script(text)


def language_name(code: str) -> str:
    if not code or code == "unknown":
        return "Unknown"
    return LANGUAGE_NAMES.get(code, code.upper())


def translate_to_english(text: str, source_language: str) -> tuple[str, bool]:
    if source_language == "en":
        return text, False

    if source_language == "unknown" and text.isascii():
        return text, False

    translated = GoogleTranslator(source="auto", target="en").translate(text)
    return translated, True


def build_short_input_warning(cleaned_word_count: int) -> dict[str, object]:
    return {
        "code": "SHORT_INPUT",
        "message": (
            "This text is shorter than the recommended minimum, so the result "
            "should be treated as lower confidence."
        ),
        "cleaned_word_count": cleaned_word_count,
        "minimum_recommended_words": MIN_WORDS,
    }


def confidence_band(fake_probability: float, real_probability: float) -> str:
    dominant = max(fake_probability, real_probability)
    if dominant >= 0.85:
        return "high"
    if dominant >= 0.7:
        return "medium"
    return "low"


def create_app() -> Flask:
    app = Flask(__name__, static_folder=str(FRONTEND_DIST_DIR), static_url_path="")
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    @app.get("/api/health")
    def health_check():
        return jsonify(
            {
                "status": "ok",
                "model_loaded": MODEL_PATH.exists(),
                "vectorizer_loaded": VECTORIZER_PATH.exists(),
                "minimum_recommended_words": MIN_WORDS,
            }
        )

    @app.post("/api/predict")
    def predict():
        payload = request.get_json(silent=True) or {}
        text = str(payload.get("text", "")).strip()

        if not text:
            return (
                jsonify(
                    {
                        "error_code": "EMPTY_INPUT",
                        "error": "Please paste a news paragraph before analyzing.",
                    }
                ),
                400,
            )

        detected_language = detect_language(text)

        try:
            model_text, translated = translate_to_english(text, detected_language)
        except Exception:
            return (
                jsonify(
                    {
                        "error_code": "TRANSLATION_UNAVAILABLE",
                        "error": (
                            "Automatic translation is unavailable right now. "
                            "Please try again or submit English text."
                        ),
                        "detected_language": {
                            "code": detected_language,
                            "name": language_name(detected_language),
                        },
                    }
                ),
                503,
            )

        cleaned_text = clean_text(model_text)
        cleaned_word_count = len(cleaned_text.split())
        original_word_count = len(text.split())

        vector = VECTORIZER.transform([cleaned_text])
        fake_probability, real_probability = MODEL.predict_proba(vector)[0]
        prediction = "REAL" if real_probability >= REAL_THRESHOLD else "FAKE"
        warnings = []
        input_quality = "standard"

        if cleaned_word_count < MIN_WORDS:
            warnings.append(build_short_input_warning(cleaned_word_count))
            input_quality = "short"

        return jsonify(
            {
                "prediction": prediction,
                "confidence": {
                    "fake": round(float(fake_probability), 4),
                    "real": round(float(real_probability), 4),
                },
                "confidence_band": confidence_band(fake_probability, real_probability),
                "detected_language": {
                    "code": detected_language,
                    "name": language_name(detected_language),
                },
                "translation": {
                    "applied": translated,
                    "text": model_text if translated else None,
                },
                "metrics": {
                    "original_word_count": original_word_count,
                    "cleaned_word_count": cleaned_word_count,
                    "minimum_recommended_words": MIN_WORDS,
                },
                "thresholds": {
                    "real_prediction_threshold": REAL_THRESHOLD,
                },
                "warnings": warnings,
                "input_quality": input_quality,
            }
        )

    @app.get("/")
    def serve_index():
        if FRONTEND_DIST_DIR.exists():
            return send_from_directory(FRONTEND_DIST_DIR, "index.html")
        return jsonify(
            {
                "message": (
                    "Frontend build not found. Run 'npm run build --prefix frontend' "
                    "or start the Vite dev server with 'npm run dev --prefix frontend'."
                )
            }
        )

    @app.get("/<path:path>")
    def serve_frontend(path: str):
        candidate = FRONTEND_DIST_DIR / path
        if FRONTEND_DIST_DIR.exists() and candidate.exists():
            return send_from_directory(FRONTEND_DIST_DIR, path)
        if FRONTEND_DIST_DIR.exists():
            return send_from_directory(FRONTEND_DIST_DIR, "index.html")
        return serve_index()

    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
