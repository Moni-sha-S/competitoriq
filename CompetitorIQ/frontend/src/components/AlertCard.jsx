import React from "react";

const SEVERITY_STYLES = {
  high: { border: "border-danger/40", dot: "bg-danger", tag: "text-danger bg-danger/10" },
  medium: { border: "border-amber/40", dot: "bg-amber", tag: "text-amber bg-amber/10" },
  low: { border: "border-success/40", dot: "bg-success", tag: "text-success bg-success/10" },
};

const TYPE_ICON = {
  "Competitor Price Drop": "↓",
  "New Promotion": "%",
  "Negative Sentiment Spike": "!",
};

export default function AlertCard({ type, message, severity = "medium", timestamp }) {
  const styles = SEVERITY_STYLES[severity] || SEVERITY_STYLES.medium;

  return (
    <div
      className={`glass rounded-xl p-4 border ${styles.border} flex items-start gap-3 animate-floatUp hover:translate-x-1 transition-transform duration-200`}
    >
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold ${styles.tag}`}>
        {TYPE_ICON[type] || "•"}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-white">{type}</p>
          <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
        </div>
        <p className="text-sm text-muted mt-1">{message}</p>
        <p className="text-xs text-muted/60 mt-2 font-mono">{timestamp}</p>
      </div>
    </div>
  );
}
