
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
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
