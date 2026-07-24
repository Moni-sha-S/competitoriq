import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import CompetitorAnalysis from "./pages/CompetitorAnalysis";
import PricePrediction from "./pages/PricePrediction";
import SentimentAnalysis from "./pages/SentimentAnalysis";
import Recommendations from "./pages/Recommendations";
import Alerts from "./pages/Alerts";

function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-base bg-grid-glow flex text-white font-body">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 px-5 md:px-10 py-8 max-w-full overflow-x-hidden">
        {React.cloneElement(children, { onMenuClick: () => setSidebarOpen(true) })}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/competitors" element={<AppLayout><CompetitorAnalysis /></AppLayout>} />
        <Route path="/prediction" element={<AppLayout><PricePrediction /></AppLayout>} />
        <Route path="/sentiment" element={<AppLayout><SentimentAnalysis /></AppLayout>} />
        <Route path="/recommendations" element={<AppLayout><Recommendations /></AppLayout>} />
        <Route path="/alerts" element={<AppLayout><Alerts /></AppLayout>} />
      </Routes>
    </BrowserRouter>
  );
}
