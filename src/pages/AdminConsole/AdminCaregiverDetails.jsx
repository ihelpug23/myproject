// src/pages/AdminConsole/AdminCaregiverDetails.jsx
import "./AdminCaregiverDetails.css";
import AdminSidebar from "../../components/AdminSidebar";
import API from "../../services/api";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Check, XCircle, ArrowLeft } from "lucide-react";

export default function AdminCaregiverDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cg, setCg] = useState(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [reason, setReason] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  // ⭐ Ensure file paths ALWAYS work (Windows + Linux)
  const normalizePath = (path) => {
    if (!path) return "";
    path = path.replace(/\\/g, "/"); // Replace Windows slashes
    if (!path.startsWith("/")) path = "/" + path;
    return path;
  };

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    try {
      const res = await API.get(`/admin/caregiver/${id}`);
      setCg(res.data);
    } catch (err) {
      console.error("Failed to load caregiver", err);
    }
  };

  const approve = async () => {
    try {
      await API.put(`/admin/approve/${id}`);
      alert("Caregiver Approved!");
      navigate("/admin/caregivers");
    } catch (err) {
      console.error("Approve error", err);
      alert("Failed to approve caregiver");
    }
  };

  const reject = async () => {
    if (!reason.trim()) return alert("Please enter a rejection reason");

    try {
      await API.put(`/admin/reject/${id}`, { reason });
      alert("Caregiver Rejected");
      navigate("/admin/caregivers");
    } catch (err) {
      console.error("Reject error", err);
      alert("Failed to reject caregiver");
    }
  };

  const openPreview = (filePath) => {
    const fullUrl = `http://localhost:5000${normalizePath(filePath)}`;
    setPreviewUrl(fullUrl);
    setShowPreview(true);
  };

  if (!cg) return <div>Loading caregiver...</div>;

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content details-page">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back
        </button>

        <h1>Caregiver Review</h1>

        <div className="details-card">
          {/* LEFT SIDE */}
          <div className="left">
            <img
              src={
                cg.profilePhoto
                  ? `http://localhost:5000${normalizePath(cg.profilePhoto)}`
                  : "/default-avatar.png"
              }
              alt="Profile"
              className="profile-lg"
            />

            <h2>{cg.user?.name}</h2>
            <p>{cg.experience} years experience</p>
            <p>{cg.location?.city || "No city provided"}</p>
          </div>

          {/* RIGHT SIDE */}
          <div className="right">
            <h3>Bio</h3>
            <p>{cg.bio || "No bio provided."}</p>

            <h3>Skills</h3>
            <div className="skills-list">
              {cg.skills?.map((s, i) => (
                <span key={i} className="skill-tag">
                  {s}
                </span>
              ))}
            </div>

            <h3>Documents</h3>
            <div className="docs">
              <p>
                <strong>ID Document:</strong>{" "}
                {cg.idDocument ? (
                  <button
                    className="view-btn"
                    onClick={() => openPreview(cg.idDocument)}
                  >
                    View ID Document
                  </button>
                ) : (
                  "Missing"
                )}
              </p>

              <p>
                <strong>Certificate:</strong>{" "}
                {cg.certificate ? (
                  <button
                    className="view-btn"
                    onClick={() => openPreview(cg.certificate)}
                  >
                    View Certificate
                  </button>
                ) : (
                  "Missing"
                )}
              </p>
            </div>

            {/* ACTION BUTTONS */}
            <div className="action-row">
              <button className="approve-btn" onClick={approve}>
                <Check size={18} /> Approve
              </button>

              <button
                className="reject-btn"
                onClick={() => setShowRejectModal(true)}
              >
                <XCircle size={18} /> Reject
              </button>
            </div>
          </div>
        </div>

        {/* Reject Modal */}
        {showRejectModal && (
          <div className="modal-overlay">
            <div className="modal-box">
              <h3>Reject Caregiver</h3>
              <textarea
                placeholder="Enter rejection reason..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />

              <div className="modal-actions">
                <button
                  className="cancel-btn"
                  onClick={() => setShowRejectModal(false)}
                >
                  Cancel
                </button>
                <button className="confirm-reject-btn" onClick={reject}>
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DOCUMENT PREVIEW */}
        {showPreview && (
          <div className="preview-overlay" onClick={() => setShowPreview(false)}>
            <div className="preview-box" onClick={(e) => e.stopPropagation()}>
              <img src={previewUrl} alt="Document" className="preview-img" />
              <button
                className="close-preview"
                onClick={() => setShowPreview(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
