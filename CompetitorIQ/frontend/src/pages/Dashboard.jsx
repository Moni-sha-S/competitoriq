import React, { useEffect, useState } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { Topbar, Loader, ErrorState } from "../components/Loader";
import KPICard from "../components/KPICard";
import AlertCard from "../components/AlertCard";
import { getDashboardSummary, getProducts, getCompetitors, getAlerts } from "../api/api";

export default function Dashboard({ onMenuClick }) {
  const [summary, setSummary] = useState(null);
  const [priceTrend, setPriceTrend] = useState([]);
  const [discountData, setDiscountData] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [summaryRes, productsRes, competitorsRes, alertsRes] = await Promise.all([
          getDashboardSummary(),
          getProducts(),
          getCompetitors(),
          getAlerts(),
        ]);

        setSummary(summaryRes.data);

        // Build a simple price-by-product trend for the chart (latest snapshot)
        const grouped = {};
        productsRes.data.data.forEach((row) => {
          if (!grouped[row.Product]) grouped[row.Product] = { name: row.Product, price: 0, count: 0 };
          grouped[row.Product].price += row.Price;
          grouped[row.Product].count += 1;
        });
        const trend = Object.values(grouped)
          .map((g) => ({ name: g.name, avgPrice: Math.round(g.price / g.count) }))
          .slice(0, 8);
        setPriceTrend(trend);

        setDiscountData(
          competitorsRes.data.map((c) => ({
            name: c.Competitor,
            discount: c.avg_discount,
            rating: c.avg_rating,
          }))
        );

        setAlerts(alertsRes.data.slice(0, 4));
        setLoading(false);
      } catch (e) {
        console.error(e);
        setError(true);
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <Loader label="Loading dashboard..." />;
  if (error) return <ErrorState />;

  return (
    <div>
      <Topbar
        title="Dashboard"
        subtitle="A live snapshot of your competitive landscape"
        onMenuClick={onMenuClick}
      />

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <KPICard label="Total Competitors" value={summary.total_competitors} accent="cyan" icon="◎" />
        <KPICard label="Products Tracked" value={summary.products_tracked} accent="violet" icon="▣" />
        <KPICard label="Avg Market Price" value={`₹${summary.avg_market_price.toLocaleString()}`} accent="amber" icon="₹" />
        <KPICard label="Active Discounts" value={summary.active_discounts} accent="success" icon="%" />
        <KPICard label="Sentiment Score" value={`${summary.sentiment_score}%`} accent="cyan" icon="♥" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Price Trend Chart */}
        <div className="lg:col-span-2 glass rounded-2xl p-6">
          <p className="section-label mb-1">Average Price by Product</p>
          <h3 className="font-display text-lg font-semibold mb-4 text-white">Price Trend Overview</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={priceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#233150" />
              <XAxis dataKey="name" stroke="#8CA0C6" fontSize={11} tick={{ fill: "#8CA0C6" }} interval={0} angle={-20} textAnchor="end" height={60} />
              <YAxis stroke="#8CA0C6" fontSize={11} tick={{ fill: "#8CA0C6" }} />
              <Tooltip contentStyle={{ background: "#111A2E", border: "1px solid #233150", borderRadius: 8, color: "#fff" }} />
              <Line type="monotone" dataKey="avgPrice" stroke="#22D3EE" strokeWidth={2.5} dot={{ fill: "#22D3EE", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Alerts */}
        <div className="glass rounded-2xl p-6">
          <p className="section-label mb-1">Live Feed</p>
          <h3 className="font-display text-lg font-semibold mb-4 text-white">Recent Alerts</h3>
          <div className="space-y-3">
            {alerts.length === 0 && <p className="text-sm text-muted">No alerts right now.</p>}
            {alerts.map((a, i) => (
              <AlertCard key={i} {...a} />
            ))}
          </div>
        </div>
      </div>

      {/* Discount Comparison */}
      <div className="glass rounded-2xl p-6">
        <p className="section-label mb-1">By Marketplace</p>
        <h3 className="font-display text-lg font-semibold mb-4 text-white">Discount Comparison</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={discountData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#233150" />
            <XAxis dataKey="name" stroke="#8CA0C6" fontSize={12} tick={{ fill: "#8CA0C6" }} />
            <YAxis stroke="#8CA0C6" fontSize={12} tick={{ fill: "#8CA0C6" }} />
            <Tooltip contentStyle={{ background: "#111A2E", border: "1px solid #233150", borderRadius: 8, color: "#fff" }} />
            <Legend wrapperStyle={{ fontSize: 12, color: "#8CA0C6" }} />
            <Bar dataKey="discount" name="Avg Discount %" fill="#818CF8" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
