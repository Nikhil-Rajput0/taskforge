import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1",
});

// Attach the JWT to every outgoing request, if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("taskforge_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize error messages so components can read err.message directly
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || error.message || "Something went wrong. Please try again.";
    const details = error.response?.data?.details;
    return Promise.reject({ message, details, status: error.response?.status });
  }
);

export default api;
