import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "./AdminTraining.css";
import { CheckCircle, XCircle, FileBadge, Loader2 } from "lucide-react";

export default function AdminTraining() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRecords = async () => {
    try {
      const res = await API.get("/training/admin/list"); // Optional: or "/training/mine" based on final backend
      setRecords(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const approve = async (id) => {
    if (!window.confirm("Approve this certification?")) return;

    await API.put(`/training/approve/${id}`);
    loadRecords();
  };

  const reject = async (id) => {
    const comment = prompt("Reason for rejection (optional):");
    await API.put(`/training/reject/${id}`, { comment });
    loadRecords();
  };

  if (loading)
    return (
      <div className="admin-load">
        <Loader2 className="spin" size={32} />
      </div>
    );

  return (
    <div className="admin-training-container">
      <h2 className="admin-title">Training Certification Requests</h2>

      {records.length === 0 ? (
        <p>No certification submissions yet.</p>
      ) : (
        <table className="training-table">
          <thead>
            <tr>
              <th>Caregiver</th>
              <th>Course</th>
              <th>Certificate</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {records.map((r) => (
              <tr key={r._id}>
                <td>{r.caregiver?.user?.name}</td>
                <td>{r.course?.title}</td>

                <td>
                  {r.certificateUrl ? (
                    <a
                      href={r.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-link"
                    >
                      <FileBadge size={18} /> View
                    </a>
                  ) : (
                    <span className="muted">No file</span>
                  )}
                </td>

                <td>
                  <span className={`status ${r.status}`}>
                    {r.status.toUpperCase()}
                  </span>
                </td>

                <td>{new Date(r.updatedAt).toLocaleString()}</td>

                <td className="actions">
                  {r.status === "completed" && (
                    <>
                      <button className="btn-approve" onClick={() => approve(r._id)}>
                        <CheckCircle size={16} /> Approve
                      </button>

                      <button className="btn-reject" onClick={() => reject(r._id)}>
                        <XCircle size={16} /> Reject
                      </button>
                    </>
                  )}
                  {r.status !== "completed" && <span className="muted">No Action</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
