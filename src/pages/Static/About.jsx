import React from "react";
import "../static/About.css";

export default function About() {
  const team = [
    { name: "Aber Charity Edna", reg: "M23B13/001", img: "/assets/edna.jpeg" },
    { name: "Muzei Frito", reg: "M23B13/049", img: "/assets/frito.jpeg" },
    { name: "Naturinda Patra", reg: "M23B13/072", img: "/assets/patra.jpeg" },
    { name: "Nukwakunda Peace", reg: "M23B13/036", img: "/assets/peace.jpeg" },
    { name: "Muloki Joseph", reg: "S23B13/034", img: "/assets/joseph.jpeg" },
    { name: "Ssentongo Nicholas", reg: "M23B13/016", img: "/assets/nick.jpeg" },
  ];

  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <img src="/assets/bg.jpg" alt="About iHelp" />
        <h1>About iHelp</h1>
        <p>
          iHelp is a digital caregiving platform that connects Ugandan families with
          verified and trained caregivers. We ensure safety, professionalism, and
          reliable mobile money payments for all child and elderly care services.
        </p>
      </section>

      {/* FEATURES */}
      <section className="about-features">
        <h2>What We Offer</h2>
        <div className="features-list">
          <div className="feature-item">✔ Verified Caregivers</div>
          <div className="feature-item">✔ Secure Mobile Money Payments</div>
          <div className="feature-item">✔ Training & Certification</div>
          <div className="feature-item">✔ Safe Booking System</div>
        </div>
      </section>

      {/* TEAM */}
      <section className="about-team">
        <h2>The Team Behind iHelp</h2>

        <div className="team-grid">
          {team.map((member) => (
            <div className="team-member" key={member.reg}>
              <img src={member.img} alt={member.name} className="team-photo" />
              <h4>{member.name}</h4>
              <p>{member.reg}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BUTTONS */}
      <section className="about-cta">
        <a href="/caregivers" className="btn">Find a Caregiver</a>
        <a href="/become-caregiver" className="btn">Become a Caregiver</a>
      </section>

    </div>
  );
}
