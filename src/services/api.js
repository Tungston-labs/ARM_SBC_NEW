import axios from "axios";
import { refreshToken } from "./useRefreshTokenService";
const baseURL = import.meta.env.VITE_API_BASE_URL;
const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const privateApi = axios.create({
  baseURL,
  headers: {
    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
  },
});

privateApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
privateApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const prevRequest = error.config;

    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !prevRequest._retry
    ) {
      prevRequest._retry = true;

      try {
        const newToken = await refreshToken();

        if (newToken) {
          localStorage.setItem("accessToken", newToken);
          prevRequest.headers.Authorization = `Bearer ${newToken}`;
          return privateApi(prevRequest); 
        } else {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
        }
      } catch (refreshError) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
      }
    }

    return Promise.reject(error);
  }
);

export default api;
