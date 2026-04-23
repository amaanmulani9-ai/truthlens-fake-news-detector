# TruthLens

TruthLens is a multilingual fake news detection web app built with a Flask backend and a Vite + React frontend. It uses the existing trained TF-IDF + Logistic Regression model, adds language detection plus best-effort translation, and presents predictions in a cleaner interface with readable confidence bars and warning states.

## What Changed

- Flask API for health checks and predictions
- Vite + React frontend with a glass-style interface
- UI localization for English, Hindi, Spanish, and French
- Short headline support with warning labels instead of hard blocking
- Legacy training and evaluation scripts updated to read CSVs from `dataset/`

## Tech Stack

- Python
- Flask
- Flask-CORS
- scikit-learn
- NLTK
- langdetect
- deep-translator
- React
- Vite
- Framer Motion
- Lucide React

## Project Layout

```text
backend/app.py              Flask API
frontend/                   Vite + React client
dataset_utils.py            Shared dataset loader for legacy scripts
train_model.py              Retrains the ML model
evaluate_model.py           Prints evaluation metrics
visualize_data.py           Generates EDA plots
fake_news_model.pkl         Trained classifier artifact
tfidf_vectorizer.pkl        Trained vectorizer artifact
```

## Local Setup

### Backend

```powershell
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend

```powershell
npm install
npm install --prefix frontend
```

## Run The Web App

Start both services together:

```powershell
npm run dev
```

Or start them separately:

```powershell
npm run backend
npm run frontend
```

Default local URLs:

- Frontend: `http://127.0.0.1:5173`
- Backend API: `http://127.0.0.1:5000`

## API

### `GET /api/health`

Returns backend readiness plus model/vectorizer availability.

### `POST /api/predict`

Request body:

```json
{
  "text": "Paste a headline, rumor, or article excerpt here."
}
```

Response includes:

- `prediction`
- `confidence`
- `confidence_band`
- `detected_language`
- `translation`
- `metrics`
- `warnings`
- `input_quality`

## Notes About Translation

- Non-English text is translated to English before scoring when translation is available.
- Translation is best-effort and depends on network availability.
- If translation fails for a non-English submission, the API returns a clear `503` error.

## Legacy ML Scripts

The following scripts still work for model experimentation:

```powershell
.\.venv\Scripts\python.exe train_model.py
.\.venv\Scripts\python.exe evaluate_model.py
.\.venv\Scripts\python.exe visualize_data.py
```

They now expect the source CSV files inside the `dataset/` folder.

## Public Repo Packaging

This project is intended to be published without the raw dataset CSVs.

Included in the repo:

- application source code
- `fake_news_model.pkl`
- `tfidf_vectorizer.pkl`

Excluded from the repo:

- `.venv`
- `frontend/node_modules`
- `frontend/dist`
- `dataset/`
