import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { logout } from "../utils/auth";
import axiosInstance from "../api/axiosInstance";
import "./ProfileDropdown.css";

const Menu = ({ user: parentUser }) => {
  const [open, setOpen] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [user, setUser] = useState(parentUser || null);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  /* ================= FETCH USER ================= */
  useEffect(() => {
    if (user) return;

    const fetchUser = async () => {
      try {
        const { data } = await axiosInstance.get("/api/auth/me");
        setUser(data);
      } catch {
        setUser(null);
      }
    };

    fetchUser();
  }, [user]);

  const getInitials = () => {
    if (!user) return "U";
    if (user.fullname) {
      return user.fullname
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase();
    }
    return user.email?.slice(0, 2).toUpperCase();
  };

  /* ================= CHANGE PASSWORD ================= */
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await axiosInstance.put("/api/auth/change-password", {
        oldPassword,
        newPassword,
        confirmPassword,
      });

      setMessage("Password updated successfully ✅");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    logout();
  };

  return (
    <div className="menu-container">
      <img src="logo.png" alt="logo" style={{ width: "50px" }} />

      <div className="menus">
        <ul>
          {["Dashboard", "Orders", "Holdings", "Positions", "Funds", "Apps"].map(
            (item) => (
              <li key={item}>
                <Link to={item === "Dashboard" ? "/" : `/${item.toLowerCase()}`}>
                  <p className="menu">{item}</p>
                </Link>
              </li>
            )
          )}
        </ul>

        <hr />

        {/* AVATAR */}
        <div className="profile" onClick={() => setOpen(!open)}>
          <div className="avatar">{getInitials()}</div>
        </div>

        {/* PROFILE POPUP */}
        {open && (
          <div className="profile-popup">
            <div className="profile-header">
              <b>{user?.fullname}</b>
              <p>{user?.email}</p>
            </div>

            <button
              className="link-btn"
              onClick={() => setShowChangePassword(!showChangePassword)}
            >
              Change Password
            </button>

            {showChangePassword && (
              <form className="password-form" onSubmit={handleChangePassword}>
                <input
                  type="password"
                  placeholder="Old password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <button type="submit">Update Password</button>

                {message && <p className="success">{message}</p>}
                {error && <p className="error">{error}</p>}
              </form>
            )}

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
