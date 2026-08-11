// api/axios.js
// A single place to set up axios. The base URL comes from here.
// The token is attached to every request automatically (via an interceptor).

import axios from "axios";

// Backend URL (from .env or default localhost:5000)
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Before every request: if a token is in localStorage, add it to the header
API.interceptors.request.use((config) => {
  const stored = localStorage.getItem("user");
  if (stored) {
    const user = JSON.parse(stored);
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
  }
  return config;
});

export default API;
