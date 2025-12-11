// src/pages/FamilyDashboard/FamilyDashboard.jsx

import "./FamilyDashboard.css";
import SidebarFamily from "../../components/SidebarFamily";
import API from "../../services/api";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FamilyDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const [overview, setOverview] = useState({
    total: 0,
    pending: 0,
    accepted: 0,
    completed: 0,
    rejected: 0,
  });

  const user = JSON.parse(localStorage.getItem("user"));

  // LOAD DASHBOARD DATA
  const loadDashboard = async () => {
    try {
      const userId = user?.id;
      if (!userId) return;

      // Load bookings
      const res = await API.get(`/bookings/family/${userId}`);
      const list = res.data || [];
      setBookings(list);

      setOverview({
        total: list.length,
        pending: list.filter((b) => b.status === "pending").length,
        accepted: list.filter((b) => b.status === "accepted").length,
        completed: list.filter((b) => b.status === "completed").length,
        rejected: list.filter((b) => b.status === "rejected").length,
      });

      // Load notifications
      try {
        const notif = await API.get(`/notifications/${userId}`);
        setNotifications(notif.data);
      } catch {
        setNotifications([]);
      }

      // Load recommended caregivers
      const cg = await API.get("/caregivers/recommended");
      setRecommended(cg.data);

    } catch (err) {
      console.error("Dashboard load failed:", err);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  // PLAN OPTIONS
  const plans = [
    { name: "Nanny (5 & below)", price: 20000 },
    { name: "Nanny (6 & above)", price: 25000 },
    { name: "Babysitter", price: 15000 },
    { name: "Elderly Caregiver", price: 30000 },
    { name: "Special Needs", price: 40000 },
  ];

  const savePlan = async (plan) => {
    try {
      await API.post("/plans/select", {
        planType: plan.name,
        price: plan.price,
      });

      setSelectedPlan(plan.name);
      setShowModal(false);

      alert("Plan saved!");
      navigate(`/caregivers?plan=${plan.name}`);

    } catch (err) {
      console.error("Plan save failed:", err);
      alert("Failed to save plan.");
    }
  };

  // PAYMENT REDIRECT
  const goToPayment = (booking) => {
    navigate(`/booking/${booking.caregiver}`, {
      state: { bookingId: booking._id, plan: booking.planType },
    });
  };

  return (
    <div className="dashboard-layout">

      <SidebarFamily />

      <div className="dashboard-content">
        
        {/* HEADER */}
        <div className="header">
          <h2>Welcome, {user?.name}</h2>
          <p>Your caregiver bookings and notifications appear here.</p>

          {!selectedPlan && (
            <button className="choose-plan-btn" onClick={() => setShowModal(true)}>
              Choose a Care Plan
            </button>
          )}
        </div>

        {/* PLAN MODAL */}
        {showModal && (
          <div className="modal-overlay">
            <div className="plan-modal">
              <h3>Select a Care Plan</h3>

              {plans.map((p) => (
                <div key={p.name} className="plan-option">
                  <h4>{p.name}</h4>
                  <p>UGX {p.price.toLocaleString()}</p>
                  <button onClick={() => savePlan(p)}>Select</button>
                </div>
              ))}

              <button className="close-modal" onClick={() => setShowModal(false)}>
                Close
              </button>
            </div>
          </div>
        )}

        {/* STATS */}
        <div className="stats-cards">
          <div className="card total"><h3>Total</h3><p>{overview.total}</p></div>
          <div className="card pending"><h3>Pending</h3><p>{overview.pending}</p></div>
          <div className="card accepted"><h3>Accepted</h3><p>{overview.accepted}</p></div>
          <div className="card completed"><h3>Completed</h3><p>{overview.completed}</p></div>
          <div className="card rejected"><h3>Rejected</h3><p>{overview.rejected}</p></div>
        </div>

        {/* NOTIFICATIONS */}
        <h3 className="section-title">Notifications</h3>
        <div className="notifications">
          {notifications.length === 0 && <p>No notifications.</p>}

          {notifications.map((n) => (
            <div key={n._id} className="notification-card">
              <p>{n.message}</p>
              <span>{new Date(n.date).toLocaleString()}</span>
            </div>
          ))}
        </div>

        {/* BOOKINGS */}
        <h3 className="section-title">Your Bookings</h3>

        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Caregiver</th>
                <th>Date</th>
                <th>Status</th>
                <th>Plan</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{b.caregiver?.user?.name}</td>
                  <td>{new Date(b.start).toLocaleString()}</td>
                  <td className={`status ${b.status}`}>{b.status}</td>
                  <td>{b.planType || "Standard"}</td>
                  <td>UGX {b.totalAmount.toLocaleString()}</td>

                  <td>
                    {b.status === "pending" && (
                      <button className="pay-btn" onClick={() => goToPayment(b)}>
                        Pay Now
                      </button>
                    )}

                    {b.status === "accepted" && (
                      <span className="accepted-tag">Confirmed</span>
                    )}

                    {b.status === "rejected" && (
                      <span className="rejected-tag">Rejected</span>
                    )}

                    {b.status === "completed" && (
                      <span className="completed-tag">Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* RECOMMENDED CAREGIVERS */}
        <h3 className="section-title">Recommended for You</h3>

        <div className="caregiver-grid">
          {recommended.length === 0 ? (
            <p>No recommended caregivers.</p>
          ) : (
            recommended.map((c) => (
              <div key={c._id} className="caregiver-card">
                <img src={c.profilePhoto || "/assets/default.jpg"} alt="Caregiver" />
                <h4>{c.user?.name}</h4>
                <p className="cg-location">{c.location?.city}</p>
                <p className="cg-meta">⭐ {c.rating || 4.8} • {c.experience} yrs</p>

                <div className="cg-buttons">
                  <button onClick={() => navigate(`/booking/${c._id}`)}>Book Now</button>
                  <button className="outline" onClick={() => navigate(`/caregiver/${c._id}`)}>
                    View Profile
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
