import axios from "axios";

const api = axios.create({
  baseURL: "https://route-glow.onrender.com/api",
});

export default api;