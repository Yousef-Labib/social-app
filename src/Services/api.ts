import axios from "axios";

// One axios object for the whole app.
// VITE_BASE_URL in .env.development = https://route-posts.routemisr.com
export const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

// Before every request: if we have a token, add it to the headers automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
