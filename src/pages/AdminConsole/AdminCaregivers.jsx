import "./AdminDashboard.css";
import "./AdminCaregivers.css";
import AdminSidebar from "../../components/AdminSidebar";
import { useEffect, useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

// ⭐ FIXED IMPORT — MUST EXIST
import { getImageUrl } from "../utils/image";



export default function AdminCaregivers() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadList();
  }, []);

  const loadList = async () => {
    try {
      const res = await API.get("/admin/pending-caregivers");
      setList(res.data || []);
    } catch (err) {
      console.error("❌ Failed to load caregivers", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content caregivers-page">
        <h1>Caregiver Verification Queue</h1>

        {loading ? (
          <p className="loading-text">Loading caregivers…</p>
        ) : list.length === 0 ? (
          <p className="empty-text">No caregivers awaiting approval.</p>
        ) : (
          <table className="pending-table">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Experience</th>
                <th>City</th>
                <th>Review</th>
              </tr>
            </thead>

            <tbody>
              {list.map((cg) => (
                <tr key={cg._id}>
                  <td>
                    <img
                      className="small-photo"
                      src={getImageUrl(cg.profilePhoto)}   // ⭐ FIXED
                      alt="Profile"
                    />
                  </td>

                  <td>{cg.user?.name || "Unknown"}</td>
                  <td>{cg.experience} yrs</td>
                  <td>{cg.location?.city || "—"}</td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => navigate(`/admin/caregiver/${cg._id}`)}
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}
