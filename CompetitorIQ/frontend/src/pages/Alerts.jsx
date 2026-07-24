import React, { useEffect, useState } from "react";
import { Topbar, Loader, ErrorState } from "../components/Loader";
import AlertCard from "../components/AlertCard";
import { getAlerts } from "../api/api";

export default function Alerts({ onMenuClick }) {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    getAlerts()
      .then((res) => {
        setAlerts(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loader label="Scanning for alerts..." />;
  if (error) return <ErrorState />;

  const types = ["All", ...new Set(alerts.map((a) => a.type))];
  const filtered = filter === "All" ? alerts : alerts.filter((a) => a.type === filter);

  return (
    <div>
      <Topbar title="Alert System" subtitle="Price drops, promotions, and sentiment spikes as they happen" onMenuClick={onMenuClick} />

      <div className="flex gap-2 mb-6 flex-wrap">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
              filter === t ? "bg-cta-gradient text-base" : "glass text-muted hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((a, i) => (
          <AlertCard key={i} {...a} />
        ))}
        {filtered.length === 0 && (
          <div className="glass rounded-2xl p-8 text-center text-muted col-span-2">No alerts match this filter.</div>
        )}
      </div>
    </div>
  );
}
