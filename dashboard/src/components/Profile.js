import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  /* =====================
     FETCH PROFILE
  ===================== */
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3002/api/auth/me",
          { withCredentials: true }
        );
        setUser(res.data);
      } catch (err) {
        navigate("/login"); // not logged in / token expired
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  /* =====================
     CHANGE PASSWORD
  ===================== */
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      const res = await axios.put(
        "http://localhost:3002/api/auth/change-password",
        {
          oldPassword,
          newPassword,
          confirmPassword,
        },
        { withCredentials: true }
      );

      setMessage(res.data.message);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  /* =====================
     LOGOUT
  ===================== */
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:3002/api/auth/logout",
        {},
        { withCredentials: true }
      );
    } finally {
      navigate("/login");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <div style={{ maxWidth: "520px", margin: "40px auto" }}>
      <h2>Profile</h2>

      {/* USER INFO */}
      <div style={{ marginBottom: "20px" }}>
        <p><b>Name:</b> {user?.fullname}</p>
        <p><b>Email:</b> {user?.email}</p>
      </div>

      <hr />

      {/* CHANGE PASSWORD */}
      <h3>Change Password</h3>

      <form onSubmit={handleChangePassword}>
        <input
          type="password"
          placeholder="Old Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <br /><br />

        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Change Password</button>
      </form>

      {error && (
        <p style={{ marginTop: "10px", color: "red" }}>{error}</p>
      )}
      {message && (
        <p style={{ marginTop: "10px", color: "green" }}>{message}</p>
      )}

      <hr />

      {/* LOGOUT */}
      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          background: "red",
          color: "white",
          padding: "8px 16px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Profile;
