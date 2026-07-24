import React from "react";

export default function KPICard({ label, value, suffix = "", delta, accent = "cyan", icon }) {
  const accentClasses = {
    cyan: "from-cyan/20 to-transparent text-cyan",
    violet: "from-violet/20 to-transparent text-violet",
    amber: "from-amber/20 to-transparent text-amber",
    success: "from-success/20 to-transparent text-success",
  };

  return (
    <div className="glass glass-hover rounded-2xl p-5 animate-floatUp relative overflow-hidden">
      <div className={`absolute -top-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br ${accentClasses[accent]} blur-2xl opacity-60`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="section-label mb-2">{label}</p>
          <p className="kpi-number">
            {value}
            <span className="text-sm text-muted ml-1 font-body">{suffix}</span>
          </p>
        </div>
        {icon && <div className={`text-2xl ${accentClasses[accent].split(" ")[1]}`}>{icon}</div>}
      </div>
      {delta && (
        <p className={`relative mt-3 text-xs font-semibold ${delta.startsWith("-") ? "text-danger" : "text-success"}`}>
          {delta.startsWith("-") ? "▼" : "▲"} {delta}
        </p>
      )}
    </div>
  );
}
