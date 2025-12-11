import { Link, useLocation, useNavigate } from "react-router-dom";
import "./SidebarFamily.css";

export default function SidebarFamily() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear user session
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    // Redirect to home page
    navigate("/");
  };

  return (
    <div className="family-sidebar">
      <h3 className="side-title">Family Menu</h3>

      <ul>
        <li className={location.pathname === "/family/dashboard" ? "active" : ""}>
          <Link to="/family/dashboard">Dashboard</Link>
        </li>

        <li className={location.pathname === "/family/profile" ? "active" : ""}>
          <Link to="/family/profile">Profile</Link>
        </li>

        <li className={location.pathname === "/family/messages" ? "active" : ""}>
          <Link to="/family/messages">Messages</Link>
        </li>

        <li className={location.pathname === "/family/support" ? "active" : ""}>
          <Link to="/family/support">Support</Link>
        </li>

        <li>
          <button 
            onClick={handleLogout}
            style={{ color: "red", background: "none", border: "none", cursor: "pointer" }}
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
}
