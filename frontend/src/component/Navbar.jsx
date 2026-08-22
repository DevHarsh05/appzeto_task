import React from "react";
import { useNavigate, Link } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>
        <Link to="/dashboard" style={{ color: "#fff", textDecoration: "none" }}>
          🎫 TicketBooking
        </Link>
      </div>

      <div style={styles.navActions}>
        {token ? (
          <>
            <span style={styles.userInfo}>
              👤 <b>{user.name || "User"}</b>
            </span>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.navLink}>
              Login
            </Link>
            <Link
              to="/register"
              style={{ ...styles.navLink, ...styles.registerBtn }}
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 30px",
    backgroundColor: "#1e293b",
    color: "#ffffff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    fontFamily: "sans-serif",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
  },
  badge: {
    fontSize: "11px",
    backgroundColor: "#3b82f6",
    color: "#fff",
    padding: "2px 6px",
    borderRadius: "4px",
    marginLeft: "6px",
    verticalAlign: "middle",
  },
  navActions: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  userInfo: {
    fontSize: "14px",
    color: "#cbd5e1",
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 14px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "13px",
  },
  navLink: {
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "500",
  },
  registerBtn: {
    backgroundColor: "#3b82f6",
    color: "#fff",
    padding: "6px 12px",
    borderRadius: "4px",
  },
};

export default Navbar;
