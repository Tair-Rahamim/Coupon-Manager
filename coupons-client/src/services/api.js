// src/services/api.js
// Import the axios library to make HTTP requests
import axios from "axios";

// Create a custom axios instance with a base URL
const API = axios.create({
  baseURL: "http://localhost:5000/api", // All requests will start with this URL
});


// Interceptor to add token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // Get the token from localStorage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // Add token to request headers
  }
  return config;
});

export default API;
