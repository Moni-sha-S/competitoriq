"""
CompetitorIQ Backend
Flask REST API serving competitor intelligence data, ML price predictions,
sentiment analysis, AI-generated recommendations, and alerts.

Run locally:
    pip install -r requirements.txt
    python app.py

Server runs on http://localhost:5000
"""
import os
import random
from datetime import datetime

import pandas as pd
from flask import Flask, jsonify, request
from flask_cors import CORS

from utils.ml_utils import predict_prices, analyze_sentiment

app = Flask(__name__)
CORS(app)  # Allow requests from React frontend (any origin - fine for a demo project)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PRODUCTS_CSV = os.path.join(BASE_DIR, "data", "products.csv")
REVIEWS_CSV = os.path.join(BASE_DIR, "data", "reviews.csv")


def load_products():
    return pd.read_csv(PRODUCTS_CSV)


def load_reviews():
    return pd.read_csv(REVIEWS_CSV)


@app.route("/")
def home():
    return jsonify({
        "message": "CompetitorIQ API is running",
        "endpoints": [
            "/products", "/competitors", "/prediction",
            "/sentiment", "/recommendations", "/alerts", "/dashboard-summary"
        ]
    })


@app.route("/products", methods=["GET"])
def get_products():
    """
    Returns product-level competitor data.
    Optional query params: product, competitor, search
    """
    df = load_products()

    product = request.args.get("product")
    competitor = request.args.get("competitor")
    search = request.args.get("search")

    if product:
        df = df[df["Product"] == product]
    if competitor:
        df = df[df["Competitor"] == competitor]
    if search:
        df = df[df["Product"].str.contains(search, case=False, na=False)]

    # Use the latest date's snapshot per Product+Competitor for table display
    latest_date = df["Date"].max()
    latest = df[df["Date"] == latest_date]

    return jsonify({
        "count": len(latest),
        "data": latest.to_dict(orient="records")
    })


@app.route("/competitors", methods=["GET"])
def get_competitors():
    """
    Returns aggregated stats per competitor: avg price, avg discount, avg rating, product count.
    """
    df = load_products()
    latest_date = df["Date"].max()
    latest = df[df["Date"] == latest_date]

    grouped = latest.groupby("Competitor").agg(
        avg_price=("Price", "mean"),
        avg_discount=("Discount", "mean"),
        avg_rating=("Rating", "mean"),
        products_tracked=("Product", "nunique"),
    ).reset_index()

    grouped["avg_price"] = grouped["avg_price"].round(2)
    grouped["avg_discount"] = grouped["avg_discount"].round(1)
    grouped["avg_rating"] = grouped["avg_rating"].round(2)

    return jsonify(grouped.to_dict(orient="records"))


@app.route("/prediction", methods=["GET"])
def get_prediction():
    """
    Predicts tomorrow's and next week's price for a given product using Linear Regression.
    Query params: product (required), competitor (optional)
    """
    df = load_products()
    product = request.args.get("product", df["Product"].unique()[0])
    competitor = request.args.get("competitor")

    result = predict_prices(df, product, competitor)
    return jsonify(result)


@app.route("/sentiment", methods=["GET"])
def get_sentiment():
    """
    Returns sentiment analysis (positive/negative/neutral %) over customer reviews.
    """
    reviews_df = load_reviews()
    result = analyze_sentiment(reviews_df)
    return jsonify(result)


@app.route("/recommendations", methods=["GET"])
def get_recommendations():
    """
    Generates AI business recommendations by combining price prediction
    and sentiment signals for each product.
    """
    df = load_products()
    reviews_df = load_reviews()
    sentiment_result = analyze_sentiment(reviews_df)
    overall_sentiment_label = (
        "Negative" if sentiment_result["summary"]["negative_pct"] > 30
        else "Positive" if sentiment_result["summary"]["positive_pct"] > 55
        else "Neutral"
    )

    recommendations = []
    for product in df["Product"].unique():
        pred = predict_prices(df, product)
        if "error" in pred:
            continue

        pct_change = pred["percent_change_next_week"]

        if pct_change < -2 and overall_sentiment_label == "Negative":
            action = "Launch a targeted discount campaign and address top customer complaints in marketing copy."
        elif pct_change < -2:
            action = "Match competitor price drop with a limited-time discount to retain market share."
        elif pct_change > 2 and overall_sentiment_label == "Positive":
            action = "Maintain current pricing and leverage positive sentiment in upcoming promotions."
        elif overall_sentiment_label == "Negative":
            action = "Improve product quality messaging and offer a loyalty incentive to offset negative sentiment."
        else:
            action = "Hold current strategy and continue monitoring competitor pricing trends."

        recommendations.append({
            "product": product,
            "competitor_price": pred["current_price"],
            "predicted_price": pred["predicted_next_week_price"],
            "sentiment": overall_sentiment_label,
            "recommendation": action,
        })

    return jsonify(recommendations)


@app.route("/alerts", methods=["GET"])
def get_alerts():
    """
    Generates alert cards for: competitor price drops, new promotions,
    and negative sentiment spikes, derived from the underlying data.
    """
    df = load_products()
    reviews_df = load_reviews()
    sentiment_result = analyze_sentiment(reviews_df)

    alerts = []
    dates = sorted(df["Date"].unique())
    if len(dates) >= 2:
        latest, previous = dates[-1], dates[-2]
        latest_df = df[df["Date"] == latest]
        prev_df = df[df["Date"] == previous]

        merged = latest_df.merge(
            prev_df, on=["Product", "Competitor"], suffixes=("_new", "_old")
        )
        merged["price_change_pct"] = (
            (merged["Price_new"] - merged["Price_old"]) / merged["Price_old"] * 100
        )

        # Price drop alerts
        drops = merged[merged["price_change_pct"] <= -3].sort_values("price_change_pct").head(5)
        for _, row in drops.iterrows():
            alerts.append({
                "type": "Competitor Price Drop",
                "severity": "high",
                "message": f"{row['Competitor']} dropped price of {row['Product']} by "
                           f"{abs(round(row['price_change_pct'], 1))}%.",
                "timestamp": str(latest),
            })

        # Promotion alerts (high discount)
        promos = latest_df[latest_df["Discount"] >= 20].sort_values("Discount", ascending=False).head(4)
        for _, row in promos.iterrows():
            alerts.append({
                "type": "New Promotion",
                "severity": "medium",
                "message": f"{row['Competitor']} is offering {row['Discount']}% off on {row['Product']}.",
                "timestamp": str(latest),
            })

    # Negative sentiment spike alert
    if sentiment_result["summary"]["negative_pct"] > 30:
        alerts.append({
            "type": "Negative Sentiment Spike",
            "severity": "high",
            "message": f"Negative sentiment has reached "
                       f"{sentiment_result['summary']['negative_pct']}% across recent reviews.",
            "timestamp": datetime.today().strftime("%Y-%m-%d"),
        })

    random.shuffle(alerts)
    return jsonify(alerts)


@app.route("/dashboard-summary", methods=["GET"])
def dashboard_summary():
    """
    Convenience endpoint powering the top KPI cards on the Dashboard page.
    """
    df = load_products()
    reviews_df = load_reviews()
    sentiment_result = analyze_sentiment(reviews_df)

    latest_date = df["Date"].max()
    latest = df[df["Date"] == latest_date]

    summary = {
        "total_competitors": df["Competitor"].nunique(),
        "products_tracked": df["Product"].nunique(),
        "avg_market_price": round(latest["Price"].mean(), 2),
        "active_discounts": int((latest["Discount"] > 0).sum()),
        "sentiment_score": sentiment_result["summary"]["positive_pct"],
    }
    return jsonify(summary)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
