// src/pages/CaregiverProfile/CaregiverProfile.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../../services/api";
import "./CaregiverProfile.css";

import {
  MapPin,
  ShieldCheck,
  Clock,
  Star,
  UserCheck,
  Briefcase,
  Award
} from "lucide-react";

export default function CaregiverProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cg, setCg] = useState(null);
  const [loading, setLoading] = useState(true);

  // ---------- LOAD CAREGIVER ----------
  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get(`/caregivers/${id}`);
        setCg(res.data);
      } catch (err) {
        console.error("Caregiver load error:", err);
      }
      setLoading(false);
    };
    load();
  }, [id]);

  // ---------- LOADING STATE ----------
  if (loading) {
    return <div className="cg-loading">Loading caregiver...</div>;
  }

  if (!cg) {
    return <div className="cg-error">Caregiver not found.</div>;
  }

  // Format category
  const categoryLabel = (cat) =>
    cat ? cat.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase()) : "";

  // Check certification
  const isCertified = Boolean(cg.certificate);

  return (
    <div className="cg-container">

      {/* HEADER INFORMATION CARD */}
      <div className="cg-header-card">

        <img
          src={cg.profilePhoto || "/assets/default.jpg"}
          alt={cg?.user?.name || "Caregiver"}
          className="cg-photo"
        />

        <div className="cg-info">

          <h2 className="cg-name">{cg.user?.name || "Unnamed Caregiver"}</h2>

          <div className="cg-badges">

            {/* VERIFIED BADGE */}
            {cg.verified?.status === "approved" ? (
              <span className="verified-badge">
                <ShieldCheck size={16} /> Verified
              </span>
            ) : cg.verified?.status === "pending" ? (
              <span className="unverified-badge">
                <Clock size={16} /> Pending Verification
              </span>
            ) : (
              <span className="unverified-badge">
                <ShieldCheck size={16} /> Not Verified
              </span>
            )}

            {/* CERTIFIED BADGE */}
            {isCertified && (
              <span className="certified-badge">
                <Award size={16} /> Certified Caregiver
              </span>
            )}
          </div>

          {/* CATEGORY */}
          <p className="cg-category">{categoryLabel(cg.category)}</p>

          {/* META DETAILS */}
          <div className="cg-meta">
            <span>
              <MapPin size={16} /> {cg.location?.city || "Location not set"}
            </span>

            <span>
              <Briefcase size={16} /> {cg.experience || 0} yrs experience
            </span>

            <span>
              <Clock size={16} /> Available
            </span>
          </div>

          {/* SKILLS */}
          <div className="cg-skills">
            {(cg.skills || []).length > 0 ? (
              cg.skills.map((s, i) => (
                <span key={i} className="skill-tag">{s}</span>
              ))
            ) : (
              <p>No skills listed</p>
            )}
          </div>

          {/* RATING PLACEHOLDER */}
          <div className="cg-rating">
            <Star size={18} className="star" />
            <span>{cg.rating || "4.8"} Rating</span>
          </div>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section className="cg-section">
        <h3>About {cg.user?.name?.split(" ")[0] || ""}</h3>
        <p>{cg.bio || "No bio provided by caregiver."}</p>
      </section>

      {/* TRAINING INDICATOR */}
      {isCertified && (
        <section className="training-info">
          <Award size={20} />
          <p>This caregiver is fully certified and has uploaded their training certificate.</p>
        </section>
      )}

      {/* BOOK NOW BUTTON */}
      <section className="cg-book-section">
        <button className="book-btn" onClick={() => navigate(`/booking/${cg._id}`)}>
          <UserCheck size={18} /> Book This Caregiver
        </button>
      </section>

    </div>
  );
}
