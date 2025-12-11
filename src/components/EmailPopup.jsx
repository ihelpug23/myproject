// src/components/EmailPopup.jsx
import { useEffect, useState } from "react";
import API from "../services/api"; // your axios instance
import "./EmailPopup.css";

export default function EmailPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [coupon, setCoupon] = useState(null);

  // only show if not previously subscribed
  useEffect(() => {
    const subscribed = localStorage.getItem("ihelp_subscribed");
    if (subscribed) return;

    // auto open after 7s
    const t = setTimeout(() => setOpen(true), 7000);

    // exit intent
    const handleMouseLeave = (e) => {
      if (e.clientY <= 0) setOpen(true);
    };
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearTimeout(t);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const close = () => setOpen(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    setBusy(true);
    setMessage("");

    try {
      const res = await API.post("/subscribe", { email });
      if (res.data?.success) {
        setMessage("Thanks — you're subscribed!");
        setCoupon(res.data.coupon || null);
        localStorage.setItem("ihelp_subscribed", "1");
      } else {
        setMessage(res.data?.message || "Subscription failed.");
      }
    } catch (err) {
      console.error("subscribe error", err);
      setMessage(err?.response?.data?.message || "Network error. Try again later.");
    } finally {
      setBusy(false);
    }
  };

  // don't render when closed
  if (!open) return null;

  return (
    <div className="ep-overlay" onClick={close}>
      <div className="ep-modal" onClick={(e) => e.stopPropagation()}>
        <button className="ep-close" onClick={close} aria-label="Close">✕</button>

        <div className="ep-left">
          <img src="/assets/logo.png" alt="iHelp" className="ep-logo" />
          <h2>Get 10% OFF your first booking</h2>
          <p>Subscribe and receive a coupon code plus caregiving tips and exclusive offers.</p>
        </div>

        <form className="ep-right" onSubmit={handleSubscribe}>
          <label htmlFor="ep-email">Email address</label>
          <input
            id="ep-email"
            type="email"
            placeholder="you@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button className="ep-btn" type="submit" disabled={busy}>
            {busy ? "Subscribing…" : "Subscribe & Get 10% OFF"}
          </button>

          {message && <p className="ep-msg">{message}</p>}

          {coupon && (
            <div className="ep-coupon">
              <strong>Your coupon:</strong>
              <div className="coupon-code">{coupon}</div>
              <small>Use this code at checkout to claim your 10% discount.</small>
            </div>
          )}

          <small className="ep-privacy">We respect your privacy. Unsubscribe anytime.</small>
        </form>
      </div>
    </div>
  );
}
