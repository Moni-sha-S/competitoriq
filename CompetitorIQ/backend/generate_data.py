"""
generate_data.py
Generates realistic sample datasets for CompetitorIQ:
 - data/products.csv  (Product, Competitor, Price, Discount, Rating, Date)
 - data/reviews.csv   (Review, Rating)

Run once: python generate_data.py
"""
import csv
import random
from datetime import datetime, timedelta

random.seed(42)

PRODUCTS = [
    "Smartphone X12", "Smartphone X12 Pro", "Wireless Earbuds Z", "Laptop Air 14",
    "Smartwatch Fit 3", "Bluetooth Speaker Mini", "4K Action Camera", "Gaming Mouse RGB",
    "Mechanical Keyboard Pro", "Tablet Lite 10"
]
COMPETITORS = ["Amazon", "Flipkart", "Meesho"]

BASE_PRICES = {p: random.randint(1500, 90000) for p in PRODUCTS}

rows = []
start_date = datetime.today() - timedelta(days=30)

for day in range(30):
    date = (start_date + timedelta(days=day)).strftime("%Y-%m-%d")
    for product in PRODUCTS:
        for competitor in COMPETITORS:
            base = BASE_PRICES[product]
            # competitor price variance
            comp_factor = {"Amazon": 1.0, "Flipkart": 0.97, "Meesho": 0.90}[competitor]
            drift = random.uniform(-0.02, 0.02) * day  # slow trend
            noise = random.uniform(-0.015, 0.015)
            price = round(base * comp_factor * (1 + drift + noise), 2)
            discount = random.choice([0, 5, 10, 12, 15, 20, 25, 30])
            rating = round(random.uniform(3.2, 4.9), 1)
            rows.append([product, competitor, price, discount, rating, date])

with open("data/products.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["Product", "Competitor", "Price", "Discount", "Rating", "Date"])
    writer.writerows(rows)

print(f"products.csv generated with {len(rows)} rows")

# ---------------- Reviews ----------------
POSITIVE_PHRASES = [
    "Amazing performance and battery life exceeded my expectations.",
    "Great value for money, highly recommend this product.",
    "Excellent build quality and super fast delivery.",
    "Camera quality is outstanding, very happy with this purchase.",
    "Superb design, smooth performance, worth every rupee.",
    "Battery backup is fantastic and charging is very quick.",
    "Customer service was helpful and product works perfectly.",
    "Best purchase this year, works flawlessly every day.",
]
NEGATIVE_PHRASES = [
    "Battery drains too fast, very disappointed with this product.",
    "Received a damaged item, poor packaging and quality control.",
    "Customer support was unhelpful and slow to respond.",
    "Product stopped working within a week, total waste of money.",
    "Overpriced for the features offered, not worth it at all.",
    "Screen has issues and touch response is laggy.",
    "Delivery was delayed by two weeks with no updates.",
    "Build quality feels cheap and flimsy compared to price.",
]
NEUTRAL_PHRASES = [
    "Product is okay, does the job but nothing special.",
    "Average performance, matches the price point roughly.",
    "It works as described, no major issues so far.",
    "Decent product, though I expected slightly better quality.",
    "Packaging was fine, product performs as advertised.",
    "Good enough for basic use, not for heavy users.",
]

review_rows = []
for _ in range(60):
    bucket = random.choices(["pos", "neg", "neu"], weights=[0.45, 0.30, 0.25])[0]
    if bucket == "pos":
        review = random.choice(POSITIVE_PHRASES)
        rating = random.choice([4, 5])
    elif bucket == "neg":
        review = random.choice(NEGATIVE_PHRASES)
        rating = random.choice([1, 2])
    else:
        review = random.choice(NEUTRAL_PHRASES)
        rating = 3
    review_rows.append([review, rating])

with open("data/reviews.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["Review", "Rating"])
    writer.writerows(review_rows)

print(f"reviews.csv generated with {len(review_rows)} rows")
