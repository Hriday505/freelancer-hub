import axios from "axios";

const api = axios.create({
  baseURL: "/api", // API root
  headers: { "Content-Type": "application/json" },
});

export default api;
