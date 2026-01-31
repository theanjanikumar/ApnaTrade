import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axiosInstance";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("/api/auth/login", {
        email,
        password,
      });

      // Redirect to dashboard (separate app)
      window.location.href = "http://localhost:3001";
    } catch (err) {
      alert(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <form
        onSubmit={handleSubmit}
        className="card p-4 shadow-sm"
        style={{ width: "360px" }}   // 🔥 MAIN FIX: SMALL WIDTH
      >
        <h4 className="mb-3 text-center">Login</h4>

        <input
          className="form-control mb-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="form-control mb-3"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn btn-primary w-100">
          Login
        </button>

        <p className="text-center mt-3 mb-0">
          Don’t have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
