import { useEffect, useState } from "react";
import API from "../../services/api";
import "./CaregiverBookings.css";

export default function CaregiverBookings(){
  const [bookings, setBookings] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  const load = async () => {
    try {
      const res = await API.get(`/bookings/caregiver/${user.id}`);
      setBookings(res.data || []);
    } catch (err) {
      console.error("load bookings", err);
    }
  };

  useEffect(()=>{ load(); }, []);

  const accept = async (id) => {
    if (!confirm("Accept this booking?")) return;
    try {
      await API.put(`/bookings/${id}/accept`);
      await load();
      alert("Booking accepted");
    } catch (err) {
      console.error(err); alert("Accept failed");
    }
  };

  const reject = async (id) => {
    const reason = prompt("Reason for rejection (optional)");
    try {
      await API.put(`/bookings/${id}/reject`, { reason });
      await load();
      alert("Booking rejected");
    } catch (err) {
      console.error(err); alert("Reject failed");
    }
  };

  return (
    <div className="cg-bookings-page">
      <h2>Bookings</h2>
      {bookings.length === 0 ? <p>No bookings yet</p> : bookings.map(b => (
        <div className="cg-booking-row" key={b._id}>
          <div className="left">
            <h4>{b.familyName || b.family?.name || "Family"}</h4>
            <p>{new Date(b.start).toLocaleString()}</p>
            <p>UGX {b.totalAmount?.toLocaleString()}</p>
            <p>Plan: {b.planType}</p>
          </div>

          <div className="right">
            <p className={`status ${b.status}`}>{b.status}</p>

            {b.status === "upcoming" || b.status === "pending" ? (
              <>
                <button className="accept" onClick={() => accept(b._id)}>Accept</button>
                <button className="reject" onClick={() => reject(b._1d)}>Reject</button>
              </>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
