// src/components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  Home,
  Users,
  Info,
  Phone,
  UserPlus,
  Menu,
  X
} from "lucide-react";

import logo from "/assets/logo.png"; 
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const hideNavbarRoutes = [
    "/login",
    "/register",
    "/forgot-password",
    "/caregiver/setup",
  ];

  if (
    hideNavbarRoutes.includes(location.pathname) ||
    location.pathname.startsWith("/caregiver")
  ) {
    return null;
  }

  return (
    <nav className="nav-glass">
      <div className="nav-container">

        {/* LOGO */}
        <Link to="/" className="nav-logo">
          <img src={logo} alt="iHelp Logo" />
          <div className="logo-text">
            <h2>iHelp</h2>
            <span>Smart Care</span>
          </div>
        </Link>

        {/* DESKTOP MENU */}
        <ul className="nav-menu">
          <li className={location.pathname === "/" ? "active" : ""}>
            <Link to="/"><Home size={18}/> Home</Link>
          </li>

          <li>
            <Link to="/caregivers"><Users size={18}/> Caregivers</Link>
          </li>

          <li>
            <Link to="/about"><Info size={18}/> About</Link>
          </li>

          <li>
            <Link to="/contact"><Phone size={18}/> Contact</Link>
          </li>

          <li>
            <Link to="/register" className="btn-register">
              <UserPlus size={18}/> Register
            </Link>
          </li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button className="nav-toggle" onClick={() => setOpen(!open)}>
          {open ? <X size={28}/> : <Menu size={28}/>}
        </button>
      </div>

      {/* MOBILE SLIDE MENU */}
      {open && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setOpen(false)}>
            <Home size={18}/> Home
          </Link>

          <Link to="/caregivers" onClick={() => setOpen(false)}>
            <Users size={18}/> Caregivers
          </Link>

          <Link to="/about" onClick={() => setOpen(false)}>
            <Info size={18}/> About
          </Link>

          <Link to="/contact" onClick={() => setOpen(false)}>
            <Phone size={18}/> Contact
          </Link>

          <Link to="/register" className="btn-register-mobile" onClick={() => setOpen(false)}>
            <UserPlus size={18}/> Register
          </Link>
        </div>
      )}
    </nav>
  );
}
