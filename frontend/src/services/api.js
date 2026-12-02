
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: `${API_BASE_URL.replace(/\/+$/, "")}/api/`,
  headers: {
    "Content-Type": "application/json",
  },
});

export const checkHealth = async () => {
  const response = await api.get("health/");
  return response.data;
};

export const predictChurn = async (customerData) => {
  const response = await api.post("predict/", customerData);
  return response.data;
};

export const getPredictionHistory = async () => {
  const response = await api.get("history/");
  return response.data;
};

export default api;
