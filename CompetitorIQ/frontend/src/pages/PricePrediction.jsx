import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Topbar, Loader, ErrorState } from "../components/Loader";
import KPICard from "../components/KPICard";
import { getProducts, getPrediction } from "../api/api";

export default function PricePrediction({ onMenuClick }) {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getProducts()
      .then((res) => {
        const unique = [...new Set(res.data.data.map((r) => r.Product))];
        setProducts(unique);
        setSelected(unique[0]);
      })
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    if (!selected) return;
    setLoading(true);
    getPrediction({ product: selected })
      .then((res) => {
        setPrediction(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [selected]);

  if (error) return <ErrorState />;

  const chartData = prediction?.historical_trend
    ? [
        ...prediction.historical_trend.map((d) => ({ date: d.date, historical: d.price })),
        { date: "Tomorrow", predicted: prediction.predicted_tomorrow_price },
        { date: "Next Week", predicted: prediction.predicted_next_week_price },
      ]
    : [];

  return (
    <div>
      <Topbar title="Price Prediction" subtitle="Linear regression forecasts for competitor pricing" onMenuClick={onMenuClick} />

      <div className="mb-6">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          className="glass rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-cyan/50"
        >
          {products.map((p) => (
            <option key={p} value={p} className="bg-panel">
              {p}
            </option>
          ))}
        </select>
      </div>

      {loading || !prediction ? (
        <Loader label="Training regression model..." />
      ) : prediction.error ? (
        <ErrorState message={prediction.error} />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <KPICard label="Current Price" value={`₹${prediction.current_price.toLocaleString()}`} accent="cyan" icon="₹" />
            <KPICard label="Predicted Tomorrow" value={`₹${prediction.predicted_tomorrow_price.toLocaleString()}`} accent="violet" icon="→" />
            <KPICard
              label="Predicted Next Week"
              value={`₹${prediction.predicted_next_week_price.toLocaleString()}`}
              delta={`${prediction.percent_change_next_week}%`}
              accent="amber"
              icon="↗"
            />
          </div>

          <div className="glass rounded-2xl p-6 mb-6">
            <p className="section-label mb-1">Forecast</p>
            <h3 className="font-display text-lg font-semibold mb-4 text-white">Historical vs Predicted Trend</h3>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#233150" />
                <XAxis dataKey="date" stroke="#8CA0C6" fontSize={10} tick={{ fill: "#8CA0C6" }} interval={4} />
                <YAxis stroke="#8CA0C6" fontSize={11} tick={{ fill: "#8CA0C6" }} domain={["auto", "auto"]} />
                <Tooltip contentStyle={{ background: "#111A2E", border: "1px solid #233150", borderRadius: 8, color: "#fff" }} />
                <Legend wrapperStyle={{ fontSize: 12, color: "#8CA0C6" }} />
                <Line type="monotone" dataKey="historical" name="Historical Price" stroke="#22D3EE" strokeWidth={2.5} dot={false} />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  name="Predicted Price"
                  stroke="#FBBF24"
                  strokeWidth={2.5}
                  strokeDasharray="6 4"
                  dot={{ fill: "#FBBF24", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass rounded-2xl p-6 border-cyan/30">
            <p className="section-label mb-2">Business Insight</p>
            <p className="text-white text-base leading-relaxed">{prediction.insight}</p>
          </div>
        </>
      )}
    </div>
  );
}
