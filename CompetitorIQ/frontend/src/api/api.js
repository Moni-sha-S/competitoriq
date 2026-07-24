import axios from "axios";

// Set REACT_APP_API_URL in a .env file for local dev / Vercel env settings.
// Falls back to localhost for local development.
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export const getDashboardSummary = () => api.get("/dashboard-summary");
export const getProducts = (params = {}) => api.get("/products", { params });
export const getCompetitors = () => api.get("/competitors");
export const getPrediction = (params = {}) => api.get("/prediction", { params });
export const getSentiment = () => api.get("/sentiment");
export const getRecommendations = () => api.get("/recommendations");
export const getAlerts = () => api.get("/alerts");

export default api;
