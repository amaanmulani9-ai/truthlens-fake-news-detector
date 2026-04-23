import joblib
import re
import nltk

nltk.download("stopwords")
from nltk.corpus import stopwords

model = joblib.load("fake_news_model.pkl")
vectorizer = joblib.load("tfidf_vectorizer.pkl")

stop_words = set(stopwords.words("english"))


def clean_text(text):
    text = text.lower()
    text = re.sub(r"http\S+", "", text)
    text = re.sub(r"[^a-zA-Z ]", "", text)
    words = [word for word in text.split() if word not in stop_words]
    return " ".join(words)


print("Enter news text (or type EXIT to quit):")

while True:
    news = input("\nNews: ")
    if news.lower() == "exit":
        break

    cleaned = clean_text(news)
    word_count = len(cleaned.split())

    vector = vectorizer.transform([cleaned])
    fake_prob, real_prob = model.predict_proba(vector)[0]

    print(f"Word count: {word_count}")

    if word_count < 15:
        print("Warning: input text is shorter than the recommended minimum.")
        print("Treat this result as lower confidence.")

    print(f"Confidence -> Fake: {fake_prob:.2f}, Real: {real_prob:.2f}")

    if real_prob >= 0.60:
        print("Prediction: REAL NEWS")
    else:
        print("Prediction: FAKE NEWS")
