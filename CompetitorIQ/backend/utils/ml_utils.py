"""
ml_utils.py
Machine Learning helpers for CompetitorIQ:
 - Linear Regression price prediction (scikit-learn)
 - Sentiment analysis (TextBlob)
"""
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from textblob import TextBlob


def predict_prices(df: pd.DataFrame, product: str, competitor: str = None):
    """
    Train a simple linear regression on historical price data for a
    given product (optionally filtered by competitor) and predict
    tomorrow's price and next week's price.
    Returns dict with historical trend + predictions + insight text.
    """
    data = df[df["Product"] == product].copy()
    if competitor:
        data = data[data["Competitor"] == competitor]

    data["Date"] = pd.to_datetime(data["Date"])
    data = data.groupby("Date", as_index=False)["Price"].mean().sort_values("Date")

    if len(data) < 2:
        return {"error": "Not enough data to predict"}

    data["day_index"] = np.arange(len(data))
    X = data[["day_index"]].values
    y = data["Price"].values

    model = LinearRegression()
    model.fit(X, y)

    last_index = data["day_index"].iloc[-1]
    tomorrow_index = np.array([[last_index + 1]])
    next_week_index = np.array([[last_index + 7]])

    tomorrow_price = float(model.predict(tomorrow_index)[0])
    next_week_price = float(model.predict(next_week_index)[0])
    current_price = float(y[-1])

    pct_change = ((next_week_price - current_price) / current_price) * 100
    direction = "decrease" if pct_change < 0 else "increase"

    insight = (
        f"Competitor prices for {product} are expected to {direction} "
        f"by {abs(round(pct_change, 1))}% over the next week."
    )

    historical_trend = [
        {"date": d.strftime("%Y-%m-%d"), "price": round(p, 2)}
        for d, p in zip(data["Date"], data["Price"])
    ]

    return {
        "product": product,
        "current_price": round(current_price, 2),
        "predicted_tomorrow_price": round(tomorrow_price, 2),
        "predicted_next_week_price": round(next_week_price, 2),
        "percent_change_next_week": round(pct_change, 2),
        "insight": insight,
        "historical_trend": historical_trend,
    }


def analyze_sentiment(reviews_df: pd.DataFrame):
    """
    Runs TextBlob sentiment polarity analysis over the reviews dataframe.
    Returns summary percentages + per-review classification + a text summary.
    """
    results = []
    pos, neg, neu = 0, 0, 0

    for _, row in reviews_df.iterrows():
        review_text = str(row["Review"])
        polarity = TextBlob(review_text).sentiment.polarity

        if polarity > 0.1:
            label = "Positive"
            pos += 1
        elif polarity < -0.1:
            label = "Negative"
            neg += 1
        else:
            label = "Neutral"
            neu += 1

        results.append({
            "review": review_text,
            "rating": int(row["Rating"]),
            "polarity": round(polarity, 3),
            "sentiment": label,
        })

    total = max(len(results), 1)
    summary = {
        "positive_pct": round((pos / total) * 100, 1),
        "negative_pct": round((neg / total) * 100, 1),
        "neutral_pct": round((neu / total) * 100, 1),
    }

    if summary["negative_pct"] > 30:
        text_summary = "Customers express notable dissatisfaction; negative sentiment is significant."
    elif summary["positive_pct"] > 60:
        text_summary = "Customers are largely satisfied with performance and overall experience."
    else:
        text_summary = "Customers appreciate performance but dislike battery life."

    return {
        "summary": summary,
        "reviews": results,
        "text_summary": text_summary,
    }
