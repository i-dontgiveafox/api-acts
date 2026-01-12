import axios from "axios";

// Create an axios instance pointing to your NestJS backend
export const api = axios.create({
  baseURL: "http://localhost:5000", // <-- Your NestJS server
  headers: {
    "Content-Type": "application/json",
  },
});

// Signup function using the axios instance
export const signup = (data) => api.post("/auth/signup", data);

// Login function using the axios instance
export const login = (data) => api.post("/auth/login", data);
