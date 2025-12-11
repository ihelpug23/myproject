import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          Have questions, feedback, or need assistance?  
          We’re here to help you every step of the way.
        </p>
      </section>

      {/* CONTACT INFO */}
      <section className="contact-info">
        <div className="info-box">
          <h3>📍 Address</h3>
          <p>Kampala, Uganda</p>
        </div>

        <div className="info-box">
          <h3>📞 Phone</h3>
          <p>+256 776135485</p>
        </div>

        <div className="info-box">
          <h3>📧 Email</h3>
          <p>ihelpug23@gmail.com</p>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section">
        <h2>Send Us a Message</h2>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message..." required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

    </div>
  );
}
