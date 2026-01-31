import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3002",
  withCredentials: true, // REQUIRED for cookie-based auth
  headers: {
    "Content-Type": "application/json",
  },
});

// No Authorization header
// No localStorage
// No auto redirect here.

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Just pass the error to the caller
    return Promise.reject(error);
  }
);

export default axiosInstance;
