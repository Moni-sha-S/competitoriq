import React from "react";

export function Loader({ label = "Loading data..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-muted">
      <div className="w-10 h-10 border-2 border-border border-t-cyan rounded-full animate-spin mb-4" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function ErrorState({ message = "Could not load data. Is the Flask backend running?" }) {
  return (
    <div className="glass rounded-2xl p-8 text-center border-danger/30">
      <p className="text-danger font-semibold mb-1">Something went wrong</p>
      <p className="text-sm text-muted">{message}</p>
    </div>
  );
}

export function Topbar({ title, subtitle, onMenuClick }) {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <button onClick={onMenuClick} className="lg:hidden mb-3 glass px-3 py-2 rounded-lg text-sm">
          ☰ Menu
        </button>
        <h1 className="font-display text-2xl md:text-3xl font-semibold text-white">{title}</h1>
        {subtitle && <p className="text-muted text-sm mt-1">{subtitle}</p>}
      </div>
      <div className="hidden md:flex items-center gap-2 glass px-4 py-2 rounded-full text-xs text-muted">
        <span className="live-dot" />
        Live
      </div>
    </div>
  );
}
