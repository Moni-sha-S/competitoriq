# CompetitorIQ

**Real-Time E-Commerce Competitor Strategy Tracker using AI and Machine Learning**

> Track Competitors. Predict Trends. Stay Ahead.

CompetitorIQ is a full-stack competitive intelligence dashboard that tracks competitor prices,
discounts, and customer sentiment across Amazon, Flipkart, and Meesho — then uses machine
learning to forecast prices and generate business recommendations.

Built as a beginner-friendly, fully deployable project (no Docker, no paid services, no
complex databases — just CSV files, Flask, and React).

---

## 1. Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Tailwind CSS, Axios, Recharts, React Router |
| Backend | Flask, Flask-CORS, REST APIs |
| Database | CSV files (`products.csv`, `reviews.csv`) |
| Machine Learning | Scikit-learn (Linear Regression), TextBlob (Sentiment Analysis) |
| Deployment | Frontend → Vercel · Backend → Render |

---

## 2. Folder Structure

```
CompetitorIQ/
├── backend/
│   ├── app.py                 # Flask app + all REST API routes
│   ├── generate_data.py       # Script that generated the sample CSVs (already run)
│   ├── requirements.txt
│   ├── utils/
│   │   └── ml_utils.py        # Linear Regression + TextBlob sentiment logic
│   └── data/
│       ├── products.csv       # 900 rows: 10 products x 3 competitors x 30 days
│       └── reviews.csv        # 60 sample customer reviews
│
├── frontend/
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .env.example
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── index.js / index.css
│       ├── App.js             # Routes
│       ├── api/api.js         # Axios client for all endpoints
│       ├── components/        # Sidebar, KPICard, AlertCard, Loader
│       └── pages/              # Landing, Dashboard, CompetitorAnalysis,
│                                 PricePrediction, SentimentAnalysis,
│                                 Recommendations, Alerts
└── README.md
```

---

## 3. Backend API Reference

All endpoints return JSON. Base URL locally: `http://localhost:5000`

| Method | Route | Description |
|---|---|---|
| GET | `/products` | Product/competitor rows. Query params: `product`, `competitor`, `search` |
| GET | `/competitors` | Aggregated stats per competitor (avg price, discount, rating) |
| GET | `/prediction` | Linear regression price forecast. Query param: `product` (required) |
| GET | `/sentiment` | Sentiment breakdown + classified reviews |
| GET | `/recommendations` | AI-generated pricing/marketing recommendations per product |
| GET | `/alerts` | Price-drop, promotion, and sentiment-spike alerts |
| GET | `/dashboard-summary` | KPI numbers for the dashboard header cards |

---

## 4. Run Locally (≈15 minutes)

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs at `http://localhost:5000`. The sample data in `data/` is already generated —
you do not need to re-run `generate_data.py` unless you want fresh random data.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env            # confirms REACT_APP_API_URL=http://localhost:5000
npm start
```

Frontend runs at `http://localhost:3000`. It talks to the Flask API via Axios using the
`REACT_APP_API_URL` environment variable.

---

## 5. Deployment Guide

### Step 1 — Create a GitHub repository

```bash
cd CompetitorIQ
git init
git add .
git commit -m "Initial commit: CompetitorIQ full-stack project"
git branch -M main
git remote add origin https://github.com/<your-username>/competitoriq.git
git push -u origin main
```

(Create the empty repo first at github.com/new, then run the commands above.)

### Step 2 — Deploy the Flask backend on Render

1. Go to [render.com](https://render.com) → **New** → **Web Service**.
2. Connect your GitHub repo, choose the `backend` folder as the **root directory**.
3. Set:
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app`
4. Deploy. Render will give you a public URL like:
   `https://competitoriq-backend.onrender.com`
5. Test it: visit `https://competitoriq-backend.onrender.com/dashboard-summary` — you should see JSON.

> Render's free tier "sleeps" after inactivity — the first request after idle time may take
> ~30 seconds to wake up. This is normal and fine for a demo/project.

### Step 3 — Deploy the React frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your GitHub repo.
2. Set **Root Directory** to `frontend`.
3. Add an environment variable:
   - `REACT_APP_API_URL` = `https://competitoriq-backend.onrender.com` (your Render URL from Step 2)
4. Deploy. Vercel will give you a public URL like:
   `https://competitoriq.vercel.app`

### Step 4 — Connect frontend and backend

The frontend already reads the backend URL from `REACT_APP_API_URL` (see `src/api/api.js`),
so once the Vercel environment variable is set correctly in Step 3, the two are connected —
no code changes needed. If you ever change the Render URL, just update that one environment
variable in Vercel and redeploy.

### Step 5 — Your public live URL

Your project is now live at your Vercel URL, e.g. `https://competitoriq.vercel.app` — this is
the link to share for your resume, placement portfolio, or Infosys Springboard demonstration.

---

## 6. Notes on the Machine Learning

- **Price Prediction** (`utils/ml_utils.py::predict_prices`): fits a `sklearn.linear_model.LinearRegression`
  on the daily average price history of a product (day index → price), then extrapolates to
  predict tomorrow's price and next week's price, along with a plain-English business insight.
- **Sentiment Analysis** (`utils/ml_utils.py::analyze_sentiment`): runs `TextBlob(...).sentiment.polarity`
  on each review and buckets it into Positive / Negative / Neutral, then computes percentage splits.
- **Recommendations**: combines the price-prediction direction with the overall sentiment label
  to generate a concrete, rule-based business action per product.

This keeps the ML simple and explainable (ideal for a viva/demo) while still being real,
working machine learning — not hardcoded text.

---

## 7. Why this stack fits a 10-hour college project

- No Docker, Kubernetes, or paid cloud services — just `pip install` and `npm install`.
- Data lives in plain CSV files, so there's no database setup or migrations to debug.
- Both deploy targets (Render + Vercel) have generous free tiers and simple GitHub-based deploys.
- The UI is a complete, professional-looking business intelligence dashboard — good for a
  resume screenshot or a live demo link in a placement interview.
