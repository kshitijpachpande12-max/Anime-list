import axios from "axios";

const Base_url =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.MODE === "development"
        ? "http://localhost:5001/api"
        : "https://anime-list-sigma.vercel.app/api");

const api = axios.create({
    baseURL: Base_url,
});

export default api;
