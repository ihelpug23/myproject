import React from "react";
import "./Privacy.css";

export default function Privacy() {
  return (
    <div className="privacy-page">
      
      <section className="privacy-hero">
        <h1>Privacy Policy</h1>
        <p>
          Your privacy is important to us. This Privacy Policy explains how iHelp collects, 
          uses, stores, and protects your personal information.
        </p>
      </section>

      <section className="privacy-section">
        <h2>1. Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul>
          <li>Personal details (name, email, phone number)</li>
          <li>Caregiver documents (ID, certificates)</li>
          <li>Payment information through mobile money or other services</li>
          <li>Usage data, such as pages visited and actions taken</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To verify caregivers and ensure safety</li>
          <li>To process bookings and payments</li>
          <li>To improve user experience and platform features</li>
          <li>To communicate updates, confirmations, or notifications</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>3. Data Protection</h2>
        <p>
          We use secure servers and encrypted communication to protect your data. 
          Only authorized personnel can access sensitive information.
        </p>
      </section>

      <section className="privacy-section">
        <h2>4. Sharing of Information</h2>
        <p>
          We do <strong>not</strong> sell or trade your personal information.  
          We may only share data with:
        </p>
        <ul>
          <li>Payment processors (e.g., Airtel Money, Stripe)</li>
          <li>SMS/notification services (e.g., Twilio)</li>
          <li>Law enforcement when required by law</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>5. Your Rights</h2>
        <ul>
          <li>Request access to your personal information</li>
          <li>Request correction of incorrect data</li>
          <li>Request deletion of your data</li>
          <li>Opt out of notifications</li>
        </ul>
      </section>

      <section className="privacy-section">
        <h2>6. Updates to This Policy</h2>
        <p>
          iHelp may update this Privacy Policy occasionally.  
          Any changes will be reflected on this page with an updated date.
        </p>
      </section>

      <section className="privacy-section">
        <h2>Contact Us</h2>
        <p>If you have questions about this policy, contact us at:</p>
        <p><strong>Email:</strong> support@ihelp.com</p>
        <p><strong>Phone:</strong> +256 700 000000</p>
      </section>

    </div>
  );
}
