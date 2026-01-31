import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3002",
  withCredentials: true, // REQUIRED for cookie-based auth
  headers: {
    "Content-Type": "application/json",
  },
});

// ❌ No localStorage
// ❌ No Authorization header
// ❌ No redirect here

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Just forward the error
    return Promise.reject(error);
  }
);

export default axiosInstance;
