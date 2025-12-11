import "./CaregiverCalendar.css";
import API from "../../services/api";
import { useEffect, useState } from "react";

export default function CaregiverCalendar() {
  const [bookings, setBookings] = useState([]);
  const [grouped, setGrouped] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const cgRes = await API.get("/caregivers/me");
        const res = await API.get(`/bookings/caregiver/${cgRes.data._id}`);
        setBookings(res.data || []);

        // group by date string
        const g = {};
        (res.data || []).forEach(b => {
          const d = new Date(b.start).toDateString();
          if (!g[d]) g[d] = [];
          g[d].push(b);
        });
        setGrouped(g);
      } catch (err) { console.error(err); }
    })();
  }, []);

  return (
    <div className="calendar-page">
      <h2>Bookings Calendar</h2>

      {Object.keys(grouped).length === 0 && <p>No bookings yet.</p>}

      {Object.keys(grouped).sort().map(date => (
        <div key={date} className="date-block">
          <h3>{date}</h3>
          <div className="date-list">
            {grouped[date].map(b => (
              <div className="cal-row" key={b._id}>
                <div className="left">
                  <strong>{b.family?.name || b.familyName}</strong>
                  <span>{new Date(b.start).toLocaleTimeString()} - {new Date(b.end).toLocaleTimeString()}</span>
                </div>
                <div className="right">
                  <span className={`status ${b.status}`}>{b.status}</span>
                  <span>UGX {b.totalAmount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
