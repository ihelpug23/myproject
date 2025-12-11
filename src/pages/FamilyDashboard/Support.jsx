import React, { useState } from "react";
import "./Support.css";
import API from "../../services/api";

export default function Support() {
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const sendSupportMessage = async (e) => {
    e.preventDefault();
    try {
      await API.post("/support", { userId: user.id, message });
      setSuccess(true);
      setMessage("");
    } catch (err) {
      console.error("Support error:", err);
    }
  };

  return (
    <div className="support-page">
      <h2>Support Center</h2>
      <p>How can we assist you today?</p>

      <form className="support-form" onSubmit={sendSupportMessage}>
        <textarea
          placeholder="Describe your issue..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>

        <button type="submit">Send Message</button>

        {success && <p className="success-msg">Message sent successfully!</p>}
      </form>

      <h3>FAQ</h3>
      <p><strong>How do I book a caregiver?</strong> Go to Caregivers → Book Now.</p>
      <p><strong>How do I cancel?</strong> Open your booking → Cancel.</p>
      <p><strong>How do I edit my profile?</strong> Dashboard → Edit Profile.</p>
    </div>
  );
}
