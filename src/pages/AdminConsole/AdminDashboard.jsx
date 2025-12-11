// src/pages/AdminConsole/AdminDashboard.jsx
import { useEffect, useState } from "react";
import API from "../../services/api";
import AdminSidebar from "../../components/AdminSidebar";

import {
  Users,
  ShieldCheck,
  CalendarDays,
  BarChart3,
  Bell,
  ArrowRight,
} from "lucide-react";

import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    caregivers: 0,
    pending: 0,
    bookings: 0,
    revenue: 0,
    todayBookings: 0,
  });

  const [recentCaregivers, setRecentCaregivers] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadStats();
    loadRecentCaregivers();
    loadNotifications();
  }, []);

  /* ---------------- LOAD STATS ---------------- */
  const loadStats = async () => {
    try {
      const res = await API.get("/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Failed to load stats:", err);
    }
  };

  /* ---------------- LOAD RECENT CAREGIVERS ---------------- */
  const loadRecentCaregivers = async () => {
    try {
      const res = await API.get("/admin/recent-caregivers");
      setRecentCaregivers(res.data);
    } catch (err) {
      console.error("Failed to load recent caregivers:", err);
      setRecentCaregivers([]);
    }
  };

  /* ---------------- LOAD ADMIN NOTIFICATIONS ---------------- */
  const loadNotifications = async () => {
    try {
      const res = await API.get("/admin/notifications");
      setNotifications(res.data);
    } catch (err) {
      console.error("Failed to load notifications:", err);
      setNotifications([]);
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content pro">

        {/* ---------- TOP BAR ----------- */}
        <div className="admin-topbar">
          <h1>Dashboard Overview</h1>

          <div className="admin-actions">
            <button className="icon-btn">
              <Bell size={18}/>
            </button>
            <button className="icon-btn">
              <BarChart3 size={18}/>
            </button>
          </div>
        </div>

        {/* ---------- METRIC CARDS ----------- */}
        <div className="pro-stats-grid">

          <div className="pro-card blue">
            <Users size={30}/>
            <div>
              <p className="label">Total Users</p>
              <p className="value">{stats.users}</p>
            </div>
          </div>

          <div className="pro-card green">
            <ShieldCheck size={30}/>
            <div>
              <p className="label">Verified Caregivers</p>
              <p className="value">{stats.caregivers}</p>
            </div>
          </div>

          <div className="pro-card yellow">
            <CalendarDays size={30}/>
            <div>
              <p className="label">Pending Approvals</p>
              <p className="value">{stats.pending}</p>
            </div>
          </div>

          <div className="pro-card red">
            <BarChart3 size={30}/>
            <div>
              <p className="label">Total Bookings</p>
              <p className="value">{stats.bookings}</p>
            </div>
          </div>

        </div>

        {/* ---------- ANALYTICS SECTION ----------- */}
        <section className="analytics-section">

          <div className="analytics-card">
            <h2>Revenue Overview</h2>
            <div className="chart-placeholder">
              📊 <span>Revenue Chart Coming Here</span>
            </div>
          </div>

          <div className="analytics-card">
            <h2>Bookings Trend</h2>
            <div className="chart-placeholder">
              📈 <span>Line Chart Coming Here</span>
            </div>
          </div>

        </section>

        {/* ---------- RECENT CAREGIVERS ----------- */}
        <section className="panel-section">
          <h2>Recent Caregiver Registrations</h2>

          <div className="panel-list">
            {recentCaregivers.length === 0 && <p>No recent caregivers.</p>}

            {recentCaregivers.map((cg) => (
              <div className="panel-item" key={cg._id}>
                <img
                  src={cg.profilePhoto || "/assets/default.jpg"}
                  alt="Caregiver"
                />
                <div>
                  <h4>{cg.user?.name}</h4>
                  <p>Status: <strong>{cg.verified?.status || "Pending"}</strong></p>
                </div>
                <ArrowRight size={18}/>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- NOTIFICATIONS ----------- */}
        <section className="panel-section">
          <h2>System Notifications</h2>

          <div className="activity-box">
            {notifications.length === 0 && (
              <p className="empty">No notifications available.</p>
            )}

            {notifications.map((n, i) => (
              <div key={i} className="activity-item">
                🔔 {n.message}
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
