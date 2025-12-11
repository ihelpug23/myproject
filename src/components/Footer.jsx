// src/components/Footer.jsx
import { Link, useLocation } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  const location = useLocation();

  const hideFooterRoutes = [
    "/login",
    "/register",
    "/forgot-password",
    "/caregiver/setup",
    "/family/dashboard",
    "/caregiver/dashboard",
    "/admin"
  ];

  if (hideFooterRoutes.some((r) => location.pathname.startsWith(r))) return null;

  return (
    <footer className="ihelp-footer">
      <div className="footer-section">

        {/* BRAND AREA */}
        <div className="footer-brand">
          <img src="/logo.png" alt="iHelp Logo" className="footer-logo" />
          <h2>iHelp</h2>
          <p>Trusted caregiving support across Uganda.</p>

          {/* SOCIAL ICONS */}
          <div className="footer-social">
            <a href="#" className="icon fb"><FaFacebook /></a>
            <a href="#" className="icon tw"><FaTwitter /></a>
            <a href="https://www.instagram.com/ihelp256/" className="icon ig"><FaInstagram /></a>
            <a href="https://www.youtube.com/@IHelp-n9y" className="icon yt"><FaYoutube /></a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-col">
          <h3>Quick Links</h3>
          <Link to="/caregivers">Find Caregivers</Link>
          <Link to="/about">About iHelp</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>📍 Kampala, Uganda</p>
          <p>📞 +256 776135485</p>
          <p>✉ support@ihelp.com</p>
        </div>

        {/* SUBSCRIBE FIELD */}
        <div className="footer-col">
          <h3>Stay Updated</h3>
          <p>Get alerts, updates & safety tips.</p>

          <div className="subscribe-box">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} iHelp. All rights reserved.
      </div>
    </footer>
  );
}
