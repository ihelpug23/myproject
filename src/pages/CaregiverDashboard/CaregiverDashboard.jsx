// src/pages/CaregiverDashboard/CaregiverDashboard.jsx
import "./CaregiverDashboard.css";
import API from "../../services/api";
import { useEffect, useState } from "react";
import {
  User,
  Bell,
  CalendarCheck,
  CheckCircle,
  Clock,
  BookOpen,
  LogOut,
  BadgeCheck,
  PhoneCall,
  MapPin,
  XCircle
} from "lucide-react";

export default function CaregiverDashboard() {
  const [caregiver, setCaregiver] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [availability, setAvailability] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      // GET caregiver profile
      const cg = await API.get("/caregivers/me");
      setCaregiver(cg.data);
      setAvailability(cg.data.availability ?? true);

      // GET caregiver bookings
      const b = await API.get(`/bookings/caregiver/${cg.data._id}`);
      setBookings(b.data || []);

    } catch (err) {
      console.error("Dashboard error:", err);
    }
  };

  // BOOKING ACTIONS
  const handleAccept = async (id) => {
    await API.put(`/bookings/accept/${id}`);
    loadDashboard();
  };

  const handleReject = async (id) => {
    await API.put(`/bookings/reject/${id}`);
    loadDashboard();
  };

  const handleComplete = async (id) => {
    await API.put(`/bookings/complete/${id}`);
    loadDashboard();
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  if (!caregiver) return <div className="loader">Loading...</div>;

  // FILTER BOOKINGS
  const pending = bookings.filter((b) => b.status === "pending");
  const upcoming = bookings.filter((b) => b.status === "accepted");
  const completed = bookings.filter((b) => b.status === "completed");

  // PROFILE COMPLETION LOGIC
  const checklist = [
    caregiver.profilePhoto,
    caregiver.bio,
    caregiver.skills?.length > 0,
    caregiver.location?.city,
    caregiver.idDocument,
    caregiver.certificate,
  ];

  const progress = Math.round(
    (checklist.filter(Boolean).length / checklist.length) * 100
  );

  return (
    <div className="cg-dashboard-wrapper">

      {/* HEADER */}
      <div className="dashboard-header">
        <div className="left">
          <h2>Welcome, {caregiver.user?.name}</h2>

          <p className={`verify-status ${caregiver.verified.status}`}>
            {caregiver.verified.status === "approved" ? (
              <>
                <BadgeCheck size={16} /> Verified Caregiver
              </>
            ) : caregiver.verified.status === "pending" ? (
              <>
                <Clock size={16} /> Verification in Review
              </>
            ) : (
              <>
                <XCircle size={16} /> Not Verified
              </>
            )}
          </p>
        </div>

        <div className="right">
          <img
            src={caregiver.profilePhoto || "/assets/default.jpg"}
            className="profile-img"
            alt="caregiver"
          />
        </div>
      </div>

      {/* SUMMARY CARDS */}
      <div className="summary-section">
        <div className="summary-card blue">
          <CalendarCheck size={24} />
          <div>
            <h4>Upcoming Jobs</h4>
            <p>{upcoming.length}</p>
          </div>
        </div>

        <div className="summary-card green">
          <CheckCircle size={24} />
          <div>
            <h4>Completed</h4>
            <p>{completed.length}</p>
          </div>
        </div>

        <div className="summary-card purple">
          <BookOpen size={24} />
          <div>
            <h4>Training Status</h4>
            <p>{caregiver.certificate ? "Certified" : "Not Certified"}</p>
          </div>
        </div>
      </div>

      {/* PROFILE PROGRESS */}
      <div className="progress-box">
        <p>Profile Completion: {progress}%</p>
        <div className="progress-bar">
          <div style={{ width: progress + "%" }}></div>
        </div>
      </div>

      {/* PENDING REQUESTS */}
      <h3 className="section-title">Pending Requests</h3>
      <div className="booking-list">
        {pending.length === 0 ? (
          <p className="empty">No pending bookings</p>
        ) : (
          pending.map((b) => (
            <div className="booking-card" key={b._id}>
              <strong>{b.family?.name}</strong>
              <span><PhoneCall size={14} /> {b.family?.phone || "N/A"}</span>

              <div className="btn-row">
                <button onClick={() => handleAccept(b._id)} className="btn-accept">
                  Accept
                </button>
                <button onClick={() => handleReject(b._id)} className="btn-reject">
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* UPCOMING WORK */}
      <h3 className="section-title">Upcoming Work</h3>
      <div className="booking-list">
        {upcoming.length === 0 ? (
          <p className="empty">No upcoming jobs</p>
        ) : (
          upcoming.map((b) => (
            <div className="booking-card upcoming" key={b._id}>
              <strong>{b.family?.name}</strong>
              <span>{new Date(b.start).toLocaleString()}</span>

              <button
                onClick={() => handleComplete(b._id)}
                className="btn-complete"
              >
                Mark as Completed
              </button>
            </div>
          ))
        )}
      </div>

      {/* COMPLETED WORK */}
      <h3 className="section-title">Completed Jobs</h3>
      <div className="booking-list">
        {completed.length === 0 ? (
          <p className="empty">No completed jobs</p>
        ) : (
          completed.map((b) => (
            <div className="booking-card completed" key={b._id}>
              <strong>{b.family?.name}</strong>
              <span>{new Date(b.start).toLocaleString()}</span>
            </div>
          ))
        )}
      </div>

      {/* TRAINING */}
      <h3 className="section-title">Training & Certification</h3>
      <div className="training-box">
        <p>Boost your profile by completing professional training courses.</p>
        <button onClick={() => (window.location.href = "/caregiver/training")}>
          Go to Training Center
        </button>
      </div>

      {/* LOGOUT */}
      <button className="logout-btn" onClick={logout}>
        <LogOut size={18} /> Logout
      </button>
    </div>
  );
}
