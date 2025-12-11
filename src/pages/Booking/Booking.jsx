import "./Booking.css";
import API from "../../services/api";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Calendar, Clock, Phone, CreditCard, Loader2, CheckCircle, XCircle } from "lucide-react";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("pending");
  const [showModal, setShowModal] = useState(false);
  const [bookingId, setBookingId] = useState(null);
  const [checking, setChecking] = useState(false);

  const [form, setForm] = useState({
    start: "",
    end: "",
    hours: 1,
    phone: "",
  });

  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("selectedPlan");
    if (saved) setSelectedPlan(JSON.parse(saved));
  }, []);

  const hourlyRate = 8000;
  const totalAmount = form.hours * hourlyRate + (selectedPlan?.price || 0);

  const validatePhone = (phone) => /^0(7|3)\d{8}$/.test(phone);

  const handleBook = async (e) => {
    e.preventDefault();

    if (!validatePhone(form.phone))
      return alert("Enter a valid Airtel number.");

    setLoading(true);

    try {
      // Create booking
      const bookRes = await API.post("/bookings", {
        caregiverId: id,
        start: form.start,
        end: form.end,
        hours: form.hours,
        totalAmount,
        phone: form.phone,
        paymentMethod: "airtel",
        planType: selectedPlan?.type || "Standard",
      });

      const newId = bookRes.data.bookingId;
      setBookingId(newId);

      await API.post("/airtel/initiate", {
        phone: form.phone,
        amount: totalAmount,
        bookingId: newId,
      });

      setShowModal(true);
      setChecking(true);
    } catch (err) {
      console.log(err);
      alert("Booking failed");
    }

    setLoading(false);
  };

  // Auto-refresh payment status
  useEffect(() => {
    if (!checking || !bookingId) return;

    let attempts = 0;

    const interval = setInterval(async () => {
      attempts++;

      try {
        const res = await API.get(`/airtel/status/${bookingId}`);
        const status = res.data.status?.toLowerCase();

        if (status === "success" || status === "successful") {
          setPaymentStatus("success");
          setChecking(false);
          clearInterval(interval);
        } else if (status === "failed") {
          setPaymentStatus("failed");
          setChecking(false);
          clearInterval(interval);
        }
      } catch {}

      if (attempts >= 15) {
        setPaymentStatus("failed");
        setChecking(false);
        clearInterval(interval);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [checking, bookingId]);

  return (
    <div className="booking-wrapper">
      <div className="booking-card fadeUp">

        <h2 className="title">Book Your Caregiver</h2>

        {selectedPlan && (
          <div className="plan-box">
            <span className="plan-label">{selectedPlan.type}</span>
            <span className="plan-price">UGX {selectedPlan.price.toLocaleString()}</span>
          </div>
        )}

        <form onSubmit={handleBook} className="booking-form">

          {/* Start Date */}
          <label className="input-label">Start Date & Time</label>
          <div className="input-group">
            <Calendar size={18} />
            <input type="datetime-local" required
              onChange={(e) => setForm({ ...form, start: e.target.value })}
            />
          </div>

          {/* End */}
          <label className="input-label">End Date & Time</label>
          <div className="input-group">
            <Clock size={18} />
            <input type="datetime-local" required
              onChange={(e) => setForm({ ...form, end: e.target.value })}
            />
          </div>

          {/* Hours */}
          <label className="input-label">Hours Needed</label>
          <div className="input-group">
            <Clock size={18} />
            <input type="number" min="1" value={form.hours}
              onChange={(e) =>
                setForm({ ...form, hours: Number(e.target.value) })
              }
            />
          </div>

          {/* Phone */}
          <label className="input-label">Phone Number (Airtel)</label>
          <div className="input-group">
            <Phone size={18} />
            <input type="tel" placeholder="075xxxxxxx" value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
            />
          </div>

          {/* Total */}
          <div className="total-bar">
            <span>Total</span>
            <strong>UGX {totalAmount.toLocaleString()}</strong>
          </div>

          {/* Submit */}
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? <Loader2 className="spin" size={18} /> : "Confirm & Pay"}
          </button>
        </form>
      </div>

      {/* PAYMENT MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal fadeUp">

            {paymentStatus === "pending" && (
              <>
                <Loader2 className="spin big" />
                <h3>Awaiting Payment...</h3>
                <p>Approve the Airtel Money prompt on your phone.</p>
              </>
            )}

            {paymentStatus === "success" && (
              <>
                <CheckCircle className="success-icon" size={60} />
                <h3>Payment Successful 🎉</h3>
                <button className="btn-done"
                  onClick={() => navigate("/family/dashboard")}
                >
                  Go to Dashboard
                </button>
              </>
            )}

            {paymentStatus === "failed" && (
              <>
                <XCircle className="failed-icon" size={60} />
                <h3>Payment Failed</h3>
                <p>Please try again.</p>
                <button className="btn-retry" onClick={() => setShowModal(false)}>
                  Retry
                </button>
              </>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
