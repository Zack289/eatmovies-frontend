import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("eatmovies_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getErrorMessage = (err: unknown): string => {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as { message?: string; details?: string[] } | undefined;
    if (data?.details?.length) return data.details.join(" ");
    if (data?.message) return data.message;
  }
  return "Something went wrong. Please try again.";
};

export default api;
