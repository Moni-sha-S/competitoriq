import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: "grid" },
  { to: "/competitors", label: "Competitor Analysis", icon: "layers" },
  { to: "/prediction", label: "Price Prediction", icon: "trend" },
  { to: "/sentiment", label: "Sentiment Analysis", icon: "chat" },
  { to: "/recommendations", label: "AI Recommendations", icon: "spark" },
  { to: "/alerts", label: "Alerts", icon: "bell" },
];

const ICONS = {
  grid: "M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z",
  layers: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 16l9 5 9-5",
  trend: "M4 19l5-6 4 4 7-9",
  chat: "M4 4h16v12H8l-4 4V4z",
  spark: "M12 2l1.8 5.6L19 9l-5.2 1.4L12 16l-1.8-5.6L5 9l5.2-1.4L12 2z",
  bell: "M6 8a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6zm4 12a2 2 0 004 0",
};

function Icon({ name, className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d={ICONS[name]} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 shrink-0 z-40 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        bg-panel/80 backdrop-blur-xl border-r border-border/60 flex flex-col`}
      >
        <div className="px-6 py-6 flex items-center gap-2 border-b border-border/60">
          <div className="w-8 h-8 rounded-lg bg-cta-gradient flex items-center justify-center font-display font-bold text-base">
            C
          </div>
          <span className="font-display font-semibold text-lg text-white">
            Competitor<span className="text-cyan">IQ</span>
          </span>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                ${
                  isActive
                    ? "bg-white/5 text-cyan border border-cyan/30 shadow-glow"
                    : "text-muted hover:text-white hover:bg-white/5"
                }`
              }
            >
              <Icon name={link.icon} className="w-4.5 h-4.5 shrink-0" />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-6 py-5 border-t border-border/60">
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="live-dot" />
            Live data · updated daily
          </div>
        </div>
      </aside>
    </>
  );
}
