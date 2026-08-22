import React, { useState, useEffect } from "react";
import Auth from "../ContextApi/Auth";
import { useNavigate } from "react-router-dom";

function DashBoard() {
  const { token, user } = Auth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalEvents: 12,
    totalBookings: 1450,
    revenue: "₹4,50,000",
    availableSeats: 320,
    soldSeats: 680,
    cancelledBookings: 25,
  });

  useEffect(() => {
    if (!token || !user) {
      navigate("/login");
    }
  }, [token, user, navigate]);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Admin Dashboard 📊</h2>
      <p style={styles.welcome}>
        Welcome back, {user?.name || user?.student_name || "Admin"}
      </p>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Total Events</h3>
          <p style={styles.number}>{stats.totalEvents}</p>
        </div>
        <div style={styles.card}>
          <h3>Total Bookings</h3>
          <p style={styles.number}>{stats.totalBookings}</p>
        </div>
        <div style={styles.card}>
          <h3>Revenue</h3>
          <p style={styles.number}>{stats.revenue}</p>
        </div>
        <div style={styles.card}>
          <h3>Available Seats</h3>
          <p style={styles.number}>{stats.availableSeats}</p>
        </div>
        <div style={styles.card}>
          <h3>Sold Seats</h3>
          <p style={styles.number}>{stats.soldSeats}</p>
        </div>
        <div style={styles.card}>
          <h3>Cancelled Bookings</h3>
          <p style={styles.number}>{stats.cancelledBookings}</p>
        </div>
      </div>

      <div style={styles.chartSection}>
        <h3>Recent Bookings & Sales Overview</h3>
        <p style={styles.chartPlaceholder}>
          [ Chart / Analytics View: Ticket Sales Over Time ]
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f8fafc",
    minHeight: "calc(100vh - 70px)",
    fontFamily: "sans-serif",
  },
  title: {
    color: "#0f172a",
    marginBottom: "5px",
  },
  welcome: {
    color: "#64748b",
    marginBottom: "25px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    border: "1px solid #e2e8f0",
    textAlign: "center",
  },
  number: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#2563eb",
    marginTop: "10px",
  },
  chartSection: {
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    border: "1px solid #e2e8f0",
    textAlign: "center",
  },
  chartPlaceholder: {
    padding: "40px",
    color: "#94a3b8",
    fontStyle: "italic",
  },
};

export default DashBoard;
