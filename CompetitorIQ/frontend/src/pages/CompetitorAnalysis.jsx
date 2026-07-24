import React, { useEffect, useMemo, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Topbar, Loader, ErrorState } from "../components/Loader";
import { getProducts } from "../api/api";

const COMPETITOR_COLORS = { Amazon: "#FBBF24", Flipkart: "#22D3EE", Meesho: "#818CF8" };

export default function CompetitorAnalysis({ onMenuClick }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [competitorFilter, setCompetitorFilter] = useState("All");
  const [sortKey, setSortKey] = useState("Price");
  const [sortDir, setSortDir] = useState("asc");

  useEffect(() => {
    getProducts()
      .then((res) => {
        setRows(res.data.data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    let data = [...rows];
    if (search) data = data.filter((r) => r.Product.toLowerCase().includes(search.toLowerCase()));
    if (competitorFilter !== "All") data = data.filter((r) => r.Competitor === competitorFilter);
    data.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      return a[sortKey] > b[sortKey] ? dir : a[sortKey] < b[sortKey] ? -dir : 0;
    });
    return data;
  }, [rows, search, competitorFilter, sortKey, sortDir]);

  const chartData = useMemo(() => {
    const grouped = {};
    filtered.forEach((r) => {
      if (!grouped[r.Product]) grouped[r.Product] = { name: r.Product };
      grouped[r.Product][r.Competitor] = r.Price;
    });
    return Object.values(grouped).slice(0, 8);
  }, [filtered]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  if (loading) return <Loader label="Loading competitor data..." />;
  if (error) return <ErrorState />;

  return (
    <div>
      <Topbar title="Competitor Analysis" subtitle="Compare products across Amazon, Flipkart, and Meesho" onMenuClick={onMenuClick} />

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search product..."
          className="glass rounded-xl px-4 py-2.5 text-sm text-white placeholder-muted outline-none focus:border-cyan/50 flex-1"
        />
        <select
          value={competitorFilter}
          onChange={(e) => setCompetitorFilter(e.target.value)}
          className="glass rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-cyan/50"
        >
          {["All", "Amazon", "Flipkart", "Meesho"].map((c) => (
            <option key={c} value={c} className="bg-panel">
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Chart */}
      <div className="glass rounded-2xl p-6 mb-6">
        <p className="section-label mb-1">Side by side</p>
        <h3 className="font-display text-lg font-semibold mb-4 text-white">Price Comparison by Product</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#233150" />
            <XAxis dataKey="name" stroke="#8CA0C6" fontSize={11} tick={{ fill: "#8CA0C6" }} interval={0} angle={-20} textAnchor="end" height={60} />
            <YAxis stroke="#8CA0C6" fontSize={11} tick={{ fill: "#8CA0C6" }} />
            <Tooltip contentStyle={{ background: "#111A2E", border: "1px solid #233150", borderRadius: 8, color: "#fff" }} />
            <Legend wrapperStyle={{ fontSize: 12, color: "#8CA0C6" }} />
            <Bar dataKey="Amazon" fill={COMPETITOR_COLORS.Amazon} radius={[4, 4, 0, 0]} />
            <Bar dataKey="Flipkart" fill={COMPETITOR_COLORS.Flipkart} radius={[4, 4, 0, 0]} />
            <Bar dataKey="Meesho" fill={COMPETITOR_COLORS.Meesho} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl p-4 md:p-6 overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="text-left text-muted border-b border-border/60">
              {["Product", "Competitor", "Price", "Discount", "Rating"].map((col) => (
                <th
                  key={col}
                  className="pb-3 pr-4 cursor-pointer select-none font-medium"
                  onClick={() => toggleSort(col)}
                >
                  {col} {sortKey === col && (sortDir === "asc" ? "↑" : "↓")}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={i} className="border-b border-border/30 hover:bg-white/5 transition-colors">
                <td className="py-3 pr-4 text-white font-medium">{r.Product}</td>
                <td className="py-3 pr-4">
                  <span
                    className="px-2 py-1 rounded-md text-xs font-semibold"
                    style={{ color: COMPETITOR_COLORS[r.Competitor], background: `${COMPETITOR_COLORS[r.Competitor]}1A` }}
                  >
                    {r.Competitor}
                  </span>
                </td>
                <td className="py-3 pr-4 font-mono text-white">₹{r.Price.toLocaleString()}</td>
                <td className="py-3 pr-4 text-success">{r.Discount}%</td>
                <td className="py-3 pr-4 text-amber">★ {r.Rating}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="5" className="py-6 text-center text-muted">
                  No results found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
