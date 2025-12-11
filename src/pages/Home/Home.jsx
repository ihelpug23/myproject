// src/pages/Home/Home.jsx
import "./Home.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Search,
  MapPin,
  Users,
  ShieldCheck,
  CreditCard,
  MessageCircleHeart,
  HeartHandshake,
  Baby,
  Accessibility,
  UserCheck,
  ArrowRightCircle
} from "lucide-react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const search = (e) => {
    e.preventDefault();
    navigate(`/caregivers?service=${query}&city=${city}`);
  };

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="home-inner">
          <h1>
            Find Trusted <span className="accent">Caregivers</span> Near You
          </h1>

          <p>
            Certified nannies, babysitters & elderly caregivers —
            safe, verified & ready to help.
          </p>

          <form className="search-form" onSubmit={search}>
            <div className="input-icon">
              <Search size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nanny, babysitter, elderly care..."
              />
            </div>

            <div className="input-icon">
              <MapPin size={18} />
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city"
              />
            </div>

            <button>
              <Search size={20} />
              Search
            </button>
          </form>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works">
        <h2>How iHelp Works</h2>

        <div className="steps">
          <div className="step">
            <Search size={32} />
            <h4>Search caregivers</h4>
          </div>

          <div className="step">
            <Users size={32} />
            <h4>View profiles & reviews</h4>
          </div>

          <div className="step">
            <CreditCard size={32} />
            <h4>Book & pay securely</h4>
          </div>

          <div className="step">
            <HeartHandshake size={32} />
            <h4>Receive professional care</h4>
          </div>
        </div>
      </section>

      {/* SERVICE CATEGORIES */}
      <section className="categories">
        <h2>Our Services</h2>

        <div className="category-grid">
          <div className="category">
            <Baby size={36} />
            <span>Nannies</span>
          </div>

          <div className="category">
            <Users size={36} />
            <span>Babysitters</span>
          </div>

          <div className="category">
            <UserCheck size={36} />
            <span>Elderly Care</span>
          </div>

          <div className="category">
            <Accessibility size={36} />
            <span>Special Needs Care</span>
          </div>
        </div>
      </section>

      {/* WHY IHELP */}
      <section className="why">
        <h2>Why Families Choose iHelp</h2>

        <div className="why-grid">

          <div className="why-card">
            <ShieldCheck size={40} />
            <h3>Verified Caregivers</h3>
            <p>Every caregiver is thoroughly reviewed and approved.</p>
          </div>

          <div className="why-card">
            <CreditCard size={40} />
            <h3>Secure Airtel Money Payments</h3>
            <p>Fast, protected, and easy payment processing.</p>
          </div>

          <div className="why-card">
            <MessageCircleHeart size={40} />
            <h3>Trusted by Families</h3>
            <p>Hundreds of families rely on our caregivers every week.</p>
          </div>

          <div className="why-card">
            <HeartHandshake size={40} />
            <h3>Easy Booking</h3>
            <p>Book a caregiver instantly through our platform.</p>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2>What Parents Are Saying</h2>

        <div className="testimonial-grid">
          <div className="testimonial">
            <p>“Amazing service! Our caregiver was kind and trustworthy.”</p>
            <span>— Sarah K.</span>
          </div>

          <div className="testimonial">
            <p>“Very easy to book and pay. IHelp made childcare stress-free.”</p>
            <span>— Daniel M.</span>
          </div>

          <div className="testimonial">
            <p>“Loved the verification process. I felt safe choosing a caregiver.”</p>
            <span>— Rebecca T.</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to book a trusted caregiver?</h2>
        <button onClick={() => navigate("/caregivers")}>
          Get Started <ArrowRightCircle size={22} />
        </button>
      </section>

    </div>
  );
}
