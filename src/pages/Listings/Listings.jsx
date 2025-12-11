// src/pages/Listings/Listings.jsx

import "./Listings.css";
import API from "../../services/api";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

export default function Listings() {
  const [caregivers, setCaregivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  // Read ?plan= from URL
  const [params] = useSearchParams();
  const selectedPlan = params.get("plan");

  // Fetch all approved caregivers
  const fetchCaregivers = async () => {
    setLoading(true);
    try {
      const res = await API.get("/caregivers");
      setCaregivers(res.data || []);
    } catch (err) {
      console.error("Fetch failed:", err);
      setCaregivers([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCaregivers();
  }, []);

  // Build correct backend image URL
  const buildImageUrl = (path) => {
    if (!path) return "/assets/default.jpg";
    if (path.startsWith("http")) return path;

    const base =
      API.defaults.baseURL?.replace(/\/api$/, "") || "http://localhost:5000";

    return `${base}${path}`;
  };

  // === FILTER BY SEARCH TEXT ===
  let filtered = caregivers.filter((c) =>
    c.user?.name?.toLowerCase().includes(searchText.toLowerCase())
  );

  // === FILTER BY PLAN (Front-end logic) ===
  if (selectedPlan) {
    filtered = filtered.filter((cg) => {
      const category = cg.category?.toLowerCase() || "";

      if (selectedPlan.includes("Nanny")) return category === "nanny";
      if (selectedPlan.includes("Babysitter")) return category === "babysitter";
      if (selectedPlan.includes("Elderly")) return category === "elderly";
      if (selectedPlan.includes("Special")) return category === "special";

      return true;
    });
  }

  return (
    <div className="listing-page">

      {/* Page Heading */}
      <h1 className="page-title">Find Your Trusted Caregiver</h1>

      {selectedPlan && (
        <p className="active-plan">
          Showing results for: <strong>{selectedPlan}</strong>
        </p>
      )}

      <p className="page-subtitle">
        Browse verified and approved caregivers — trained, background-checked,
        and ready to provide professional care.
      </p>

      {/* Search Bar */}
      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search caregiver name..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* Caregiver Grid */}
      {loading ? (
        <div className="loading">Loading caregivers...</div>
      ) : filtered.length === 0 ? (
        <div className="no-results">No caregivers match your plan or search.</div>
      ) : (
        <div className="caregiver-grid">
          {filtered.map((c) => (
            <div className="caregiver-card" key={c._id}>

              {/* IMAGE */}
              <img
                src={buildImageUrl(c.profilePhoto)}
                className="caregiver-img"
                alt={c.user?.name}
              />

              {/* NAME */}
              <h3 className="caregiver-name">{c.user?.name}</h3>

              {/* LOCATION + EXPERIENCE */}
              <p className="caregiver-meta">
                📍 {c.location?.city || "City not set"} <br />
                🎓 {c.experience || "0"} yrs experience
              </p>

              {/* RATING */}
              <p className="caregiver-rating">
                ⭐ {c.ratings?.avg ? c.ratings.avg.toFixed(1) : "4.8"}
              </p>

              {/* SKILLS */}
              <div className="tag-list">
                {(c.skills || []).slice(0, 3).map((s, i) => (
                  <span key={i} className="tag">
                    {s}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="btn-row">
                <Link to={`/booking/${c._id}`} className="book-btn">
                  Book Now
                </Link>
                <Link to={`/caregiver/${c._id}`} className="details-btn">
                  Details
                </Link>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}
