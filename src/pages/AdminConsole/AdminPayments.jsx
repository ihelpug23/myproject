import "./AdminPayments.css";
import { useEffect, useState } from "react";
import API from "../../services/api";

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/payments");
      setPayments(res.data || []);
      setError("");
    } catch (err) {
      console.error("Failed to load payments", err);
      setError("Failed to load payment records.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-page">
      <h2>Payments</h2>

      {/* Loading State */}
      {loading && <p className="loading-text">Loading payments...</p>}

      {/* Error State */}
      {error && <p className="error-text">{error}</p>}

      {/* Empty State */}
      {!loading && payments.length === 0 && !error && (
        <p className="empty-text">No payments recorded yet.</p>
      )}

      {/* Table */}
      {!loading && payments.length > 0 && !error && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Family</th>
              <th>Caregiver</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((p) => (
              <tr key={p._id}>
                <td>{p.family?.name || "N/A"}</td>
                <td>{p.caregiver?.user?.name || "N/A"}</td>
                <td>UGX {p.amount?.toLocaleString()}</td>
                <td>{p.method}</td>
                <td>{new Date(p.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
