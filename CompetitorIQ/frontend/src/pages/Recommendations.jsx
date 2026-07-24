import React, { useEffect, useState } from "react";
import { Topbar, Loader, ErrorState } from "../components/Loader";
import { getRecommendations } from "../api/api";

const SENTIMENT_COLOR = { Positive: "text-success", Negative: "text-danger", Neutral: "text-muted" };

export default function Recommendations({ onMenuClick }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getRecommendations()
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader label="Generating AI recommendations..." />;
  if (error) return <ErrorState />;

  return (
    <div>
      <Topbar
        title="AI Recommendation Engine"
        subtitle="Pricing and marketing actions generated from price + sentiment signals"
        onMenuClick={onMenuClick}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {data.map((rec, i) => (
          <div key={i} className="glass glass-hover rounded-2xl p-6 animate-floatUp">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-lg text-white">{rec.product}</h3>
              <span className={`text-xs font-semibold px-2 py-1 rounded-md bg-white/5 ${SENTIMENT_COLOR[rec.sentiment]}`}>
                {rec.sentiment}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <p className="section-label mb-1">Competitor Price</p>
                <p className="font-mono text-lg text-white">₹{rec.competitor_price.toLocaleString()}</p>
              </div>
              <div>
                <p className="section-label mb-1">Predicted Price</p>
                <p className="font-mono text-lg text-cyan">₹{rec.predicted_price.toLocaleString()}</p>
              </div>
            </div>

            <div className="bg-cta-gradient/10 border border-cyan/20 rounded-xl p-4">
              <p className="text-xs font-semibold text-cyan mb-1 uppercase tracking-wide">Recommendation</p>
              <p className="text-sm text-white leading-relaxed">{rec.recommendation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
