import React from "react";
import { Link } from "react-router-dom";

const FEATURES = [
  {
    title: "Competitor Tracking",
    desc: "Monitor pricing, discounts, and ratings across Amazon, Flipkart, and Meesho in one view.",
    icon: "◎",
    accent: "text-cyan",
  },
  {
    title: "Price Prediction",
    desc: "Linear regression models forecast tomorrow's and next week's competitor prices.",
    icon: "↗",
    accent: "text-violet",
  },
  {
    title: "Sentiment Intelligence",
    desc: "NLP-driven sentiment scoring surfaces what customers love and what they don't.",
    icon: "◈",
    accent: "text-amber",
  },
  {
    title: "AI Recommendations",
    desc: "Get concrete pricing and marketing actions generated from live market signals.",
    icon: "✦",
    accent: "text-success",
  },
];

const STEPS = [
  { n: "01", label: "Ingest", desc: "Competitor prices, discounts, and reviews are loaded from tracked data sources." },
  { n: "02", label: "Model", desc: "Scikit-learn regression and sentiment models process the signal." },
  { n: "03", label: "Act", desc: "The dashboard surfaces alerts and recommendations you can act on today." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-base bg-grid-glow text-white font-body overflow-x-hidden">
      {/* Nav */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cta-gradient flex items-center justify-center font-display font-bold">
            C
          </div>
          <span className="font-display font-semibold text-lg">
            Competitor<span className="text-cyan">IQ</span>
          </span>
        </div>
        <Link to="/dashboard" className="btn-secondary text-sm !py-2 !px-5">
          Open Dashboard
        </Link>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto text-center px-6 pt-16 pb-24">
        <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full text-xs text-muted mb-8 animate-floatUp">
          <span className="live-dot" />
          Tracking 10 products across 3 marketplaces, updated daily
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.1] mb-6 animate-floatUp">
          Track Competitors.
          <br />
          <span className="bg-cta-gradient bg-clip-text text-transparent">Predict Trends.</span>
          <br />
          Stay Ahead.
        </h1>
        <p className="text-muted text-base md:text-lg max-w-2xl mx-auto mb-10 animate-floatUp">
          CompetitorIQ is an AI-powered competitive intelligence platform that watches competitor
          prices, discounts, and customer sentiment — then tells you exactly what to do next.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-floatUp">
          <Link to="/dashboard" className="btn-primary">
            Launch Dashboard →
          </Link>
          <Link to="/recommendations" className="btn-secondary">
            View AI Recommendations
          </Link>
        </div>
      </section>

      {/* Feature cards */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <p className="section-label text-center mb-3">What it does</p>
        <h2 className="font-display text-2xl md:text-3xl font-semibold text-center mb-12">
          Everything a strategy team needs, in one dashboard
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="glass glass-hover rounded-2xl p-6">
              <div className={`text-3xl mb-4 ${f.accent}`}>{f.icon}</div>
              <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 pb-28">
        <div className="glass rounded-3xl p-8 md:p-12">
          <p className="section-label text-center mb-3">How it works</p>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-center mb-12">
            From raw market data to a business decision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {STEPS.map((s, i) => (
              <div key={s.n} className="relative">
                <div className="font-mono text-4xl font-bold text-white/10 mb-2">{s.n}</div>
                <h3 className="font-display font-semibold text-lg mb-2 text-white">{s.label}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-4 right-[-2rem] w-8 h-px bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto text-center px-6 pb-28">
        <h2 className="font-display text-3xl font-semibold mb-4">Ready to see where you stand?</h2>
        <p className="text-muted mb-8">
          Explore live competitor data, price forecasts, and AI-generated recommendations.
        </p>
        <Link to="/dashboard" className="btn-primary">
          Open the Dashboard →
        </Link>
      </section>

      <footer className="border-t border-border/60 py-8 text-center text-xs text-muted">
        CompetitorIQ — built with React, Flask, and scikit-learn.
      </footer>
    </div>
  );
}
