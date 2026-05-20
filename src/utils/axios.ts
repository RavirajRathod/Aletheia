import axios from "axios";
import { useAuthStore } from "@/features/auth/store";
import { handleResponseSuccess, handleResponseError } from "./apiMiddleware";

// Create axios instance
export const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});


// Request Interceptor
api.interceptors.request.use(
  (config) => {
    // get token from zustand
    const token = useAuthStore.getState().token;

    // attach token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);


// Response Interceptor
api.interceptors.response.use(handleResponseSuccess, (error) => {
  // Handle unauthorized
  if (error.response?.status === 401) {
    console.log("Unauthorized");

    // optional logout
    useAuthStore.getState().logout();
  }

  return handleResponseError(error);
});