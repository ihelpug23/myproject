// src/pages/AdminConsole/AdminMarketing.jsx
import AdminSidebar from "../../components/AdminSidebar";
import "./AdminDashboard.css";
import "./AdminMarketing.css"; // NEW File for styling
import API from "../../services/api";
import { useEffect, useState } from "react";

export default function AdminMarketing() {
  const [subscribers, setSubscribers] = useState([]);
  const [html, setHtml] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubs();
  }, []);

  const loadSubs = async () => {
    try {
      const res = await API.get("/subscribe/list");
      setSubscribers(res.data || []);
    } catch (err) {
      console.error("Failed to load subscribers", err);
    } finally {
      setLoading(false);
    }
  };

  const sendEmail = async () => {
    if (!html.trim()) return alert("Write your message.");

    try {
      await API.post("/subscribe/send-marketing", { html });
      alert("Email sent!");
      setHtml("");
    } catch (err) {
      alert("Failed to send email.");
    }
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />

      <main className="admin-content marketing-page">

        <h1>Email Marketing</h1>

        {/* MARKETING EDITOR */}
        <div className="email-card">
          <textarea
            className="email-box"
            placeholder="Write your marketing email here…"
            value={html}
            onChange={(e) => setHtml(e.target.value)}
          />

          <button className="send-email-btn" onClick={sendEmail}>
            Send Email
          </button>
        </div>

        {/* SUBSCRIBERS LIST */}
        <h2>Subscribers</h2>

        {loading ? (
          <p className="loading-text">Loading subscribers…</p>
        ) : subscribers.length === 0 ? (
          <p className="empty-text">No subscribers found.</p>
        ) : (
          <table className="subscriber-table">
            <thead>
              <tr>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((s) => (
                <tr key={s._id}>
                  <td>{s.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </main>
    </div>
  );
}
