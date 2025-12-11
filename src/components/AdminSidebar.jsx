// src/components/AdminSidebar.jsx
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users2,
  ShieldCheck,
  CalendarCheck,
  Wallet,
  Mail,
  Settings,
  Bell,
  GraduationCap,
  LogOut
} from "lucide-react";
import "./AdminSidebar.css";

export default function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <h2 className="admin-title">iHelp Admin</h2>

      <ul className="admin-menu">

        <li>
          <NavLink to="/admin" end>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/caregivers">
            <ShieldCheck size={18} /> Caregiver Approvals
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/users">
            <Users2 size={18} /> Users
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/bookings">
            <CalendarCheck size={18} /> Bookings
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/payments">
            <Wallet size={18} /> Payments & Payouts
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/training">
            <GraduationCap size={18} /> Training Center
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/notifications">
            <Bell size={18} /> Notifications
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/marketing">
            <Mail size={18} /> Email Marketing
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/settings">
            <Settings size={18} /> Settings
          </NavLink>
        </li>

      </ul>

      <button
        className="admin-logout-btn"
        onClick={() => {
          localStorage.clear();
          window.location.href = "/login";
        }}
      >
        <LogOut size={18} /> Logout
      </button>
    </aside>
  );
}
