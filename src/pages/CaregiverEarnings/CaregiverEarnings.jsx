import "./CaregiverEarnings.css";
import API from "../../services/api";
import { useEffect, useState } from "react";

export default function CaregiverEarnings() {
  const [caregiver, setCaregiver] = useState(null);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        // get caregiver profile to obtain caregiver._id
        const cgRes = await API.get("/caregivers/me");
        setCaregiver(cgRes.data);

        // get earnings by caregiver ID
        const earningsRes = await API.get(`/bookings/earnings/${cgRes.data._id}`);
        setSummary(earningsRes.data);
      } catch (err) {
        console.error("Earnings load error:", err);
      }
    })();
  }, []);

  if (!caregiver || !summary) return <div className="loading">Loading...</div>;

  return (
    <div className="earnings-page">
      <div className="earnings-header">
        <h2>Earnings — {caregiver.user?.name}</h2>
      </div>

      <div className="earnings-cards">
        <div className="card">
          <h4>Total Earned</h4>
          <p>UGX {summary.totalEarnings?.toLocaleString()}</p>
        </div>

        <div className="card">
          <h4>Jobs Completed</h4>
          <p>{summary.jobsCompleted}</p>
        </div>

        <div className="card">
          <h4>Pending Payouts</h4>
          <p>{summary.pendingCount ?? 0}</p>
        </div>
      </div>

      <h3>Completed Bookings</h3>
      <div className="completed-list">
        {summary.completedBookings && summary.completedBookings.length === 0 && <p>No completed bookings.</p>}
        {summary.completedBookings && summary.completedBookings.map((b) => (
          <div className="completed-row" key={b._id}>
            <div className="left">
              <strong>{b.family?.name || b.familyName}</strong>
              <span>{new Date(b.start).toLocaleDateString()}</span>
            </div>
            <div className="right">UGX {b.totalAmount?.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
