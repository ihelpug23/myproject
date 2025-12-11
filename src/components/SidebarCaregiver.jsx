// src/components/SidebarCaregiver.jsx
import { Link } from "react-router-dom";
import "./SidebarCaregiver.css";

export default function SidebarCaregiver() {
  return (
    <aside className="sidebar-family">
      <h2 className="side-title">Caregiver Menu</h2>
      <ul className="side-menu">
        <li><Link to="/caregiver/dashboard">Dashboard</Link></li>
        <li><Link to="/caregiver/bookings">My Bookings</Link></li>
        <li><Link to="/caregiver/profile">My Profile</Link></li>
        <li><Link to="/caregiver/messages">Messages</Link></li>
        <li><Link to="/caregiver/support">Support</Link></li>
        <li><Link to="/logout">Logout</Link></li>
      </ul>
    </aside>
  );
}
