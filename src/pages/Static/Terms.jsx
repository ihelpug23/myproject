import React from "react";
import "./Terms.css";

export default function Terms() {
  return (
    <div className="terms-page">

      {/* HERO */}
      <section className="terms-hero">
        <h1>Terms & Conditions</h1>
        <p>
          These Terms and Conditions outline the rules and guidelines for using the iHelp platform.
        </p>
      </section>

      {/* SECTION 1 */}
      <section className="terms-section">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By creating an account or using iHelp, you agree to follow these Terms and Conditions.
          If you do not agree, you should discontinue use of the platform.
        </p>
      </section>

      {/* SECTION 2 */}
      <section className="terms-section">
        <h2>2. User Responsibilities</h2>
        <ul>
          <li>You must provide accurate and truthful information when registering.</li>
          <li>You are responsible for maintaining the confidentiality of your login details.</li>
          <li>You must not use the platform for fraudulent or harmful activities.</li>
        </ul>
      </section>

      {/* SECTION 3 */}
      <section className="terms-section">
        <h2>3. Caregiver Requirements</h2>
        <ul>
          <li>All caregivers must provide valid identification and certification documents.</li>
          <li>Caregivers must attend mandatory training sessions when applicable.</li>
          <li>Any false or misleading information will result in account termination.</li>
        </ul>
      </section>

      {/* SECTION 4 */}
      <section className="terms-section">
        <h2>4. Booking & Payments</h2>
        <ul>
          <li>All payments must be made through the approved mobile money or card systems.</li>
          <li>iHelp is not responsible for external payment processing delays or failures.</li>
          <li>Cancellations must follow the platform’s cancellation policy.</li>
        </ul>
      </section>

      {/* SECTION 5 */}
      <section className="terms-section">
        <h2>5. Prohibited Activities</h2>
        <ul>
          <li>Impersonation or identity fraud.</li>
          <li>Harassment, abuse, or harmful conduct.</li>
          <li>Attempting to hack, damage, or misuse the platform.</li>
        </ul>
      </section>

      {/* SECTION 6 */}
      <section className="terms-section">
        <h2>6. Limitation of Liability</h2>
        <p>
          iHelp provides a platform to connect families and caregivers but does not assume
          responsibility for actions taken during caregiving sessions outside the platform.
        </p>
      </section>

      {/* SECTION 7 */}
      <section className="terms-section">
        <h2>7. Account Termination</h2>
        <p>
          We reserve the right to suspend or delete accounts that violate our Terms and Conditions.
        </p>
      </section>

      {/* SECTION 8 */}
      <section className="terms-section">
        <h2>8. Updates to Terms</h2>
        <p>
          iHelp may update these Terms occasionally. Users will be notified of major changes,
          and continued use of the platform signifies acceptance of the new Terms.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section className="terms-section">
        <h2>Contact Us</h2>
        <p>If you have questions about these Terms, contact us at:</p>
        <p><strong>Email:</strong> support@ihelp.com</p>
        <p><strong>Phone:</strong> +256 700 000000</p>
      </section>

    </div>
  );
}
