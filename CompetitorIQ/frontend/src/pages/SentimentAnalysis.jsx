import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Topbar, Loader, ErrorState } from "../components/Loader";
import { getSentiment } from "../api/api";

const COLORS = { Positive: "#34D399", Negative: "#F87171", Neutral: "#8CA0C6" };

export default function SentimentAnalysis({ onMenuClick }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    getSentiment()
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader label="Running sentiment analysis..." />;
  if (error) return <ErrorState />;

  const pieData = [
    { name: "Positive", value: data.summary.positive_pct },
    { name: "Negative", value: data.summary.negative_pct },
    { name: "Neutral", value: data.summary.neutral_pct },
  ];

  const reviews = filter === "All" ? data.reviews : data.reviews.filter((r) => r.sentiment === filter);

  return (
    <div>
      <Topbar title="Sentiment Analysis" subtitle="TextBlob-powered NLP over customer reviews" onMenuClick={onMenuClick} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="glass rounded-2xl p-6 lg:col-span-1 flex flex-col items-center">
          <p className="section-label mb-4 self-start">Overall Split</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={COLORS[entry.name]} stroke="none" />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "#111A2E", border: "1px solid #233150", borderRadius: 8, color: "#fff" }} />
              <Legend wrapperStyle={{ fontSize: 12, color: "#8CA0C6" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 grid grid-cols-3 gap-4">
          <div className="glass rounded-2xl p-5 flex flex-col justify-center items-center">
            <p className="text-3xl font-mono font-bold text-success">{data.summary.positive_pct}%</p>
            <p className="section-label mt-2">Positive</p>
          </div>
          <div className="glass rounded-2xl p-5 flex flex-col justify-center items-center">
            <p className="text-3xl font-mono font-bold text-danger">{data.summary.negative_pct}%</p>
            <p className="section-label mt-2">Negative</p>
          </div>
          <div className="glass rounded-2xl p-5 flex flex-col justify-center items-center">
            <p className="text-3xl font-mono font-bold text-muted">{data.summary.neutral_pct}%</p>
            <p className="section-label mt-2">Neutral</p>
          </div>
          <div className="col-span-3 glass rounded-2xl p-6 border-cyan/30">
            <p className="section-label mb-2">Summary</p>
            <p className="text-white leading-relaxed">{data.text_summary}</p>
          </div>
        </div>
      </div>

      {/* Review table */}
      <div className="glass rounded-2xl p-4 md:p-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <h3 className="font-display text-lg font-semibold text-white">Customer Reviews</h3>
          <div className="flex gap-2">
            {["All", "Positive", "Negative", "Neutral"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filter === f ? "bg-cta-gradient text-base" : "glass text-muted hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[500px]">
            <thead>
              <tr className="text-left text-muted border-b border-border/60">
                <th className="pb-3 pr-4 font-medium">Review</th>
                <th className="pb-3 pr-4 font-medium">Rating</th>
                <th className="pb-3 pr-4 font-medium">Sentiment</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((r, i) => (
                <tr key={i} className="border-b border-border/30 hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 text-white max-w-md">{r.review}</td>
                  <td className="py-3 pr-4 text-amber">★ {r.rating}</td>
                  <td className="py-3 pr-4">
                    <span
                      className="px-2 py-1 rounded-md text-xs font-semibold"
                      style={{ color: COLORS[r.sentiment], background: `${COLORS[r.sentiment]}1A` }}
                    >
                      {r.sentiment}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
