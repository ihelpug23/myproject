// src/App.jsx
import { Routes, Route, useLocation } from "react-router-dom";

// Layout
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Home from "./pages/Home/Home";
import Listings from "./pages/Listings/Listings";
import CaregiverProfile from "./pages/CaregiverProfile/CaregiverProfile";

// Static Pages
import About from "./pages/static/About.jsx";
import Contact from "./pages/static/Contact.jsx";
import Privacy from "./pages/static/Privacy.jsx";
import Terms from "./pages/static/Terms.jsx";

// Auth
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

// Booking
import Booking from "./pages/Booking/Booking";

// Family Dashboard
import FamilyDashboard from "./pages/FamilyDashboard/FamilyDashboard";
import FamilyProfile from "./pages/FamilyDashboard/FamilyProfile";
import Messages from "./pages/FamilyDashboard/Messages";
import Support from "./pages/FamilyDashboard/Support";

// Caregiver Dashboard
import CaregiverDashboard from "./pages/CaregiverDashboard/CaregiverDashboard";
import CaregiverSetup from "./pages/CaregiverSetup/CaregiverSetup";
import CaregiverEarnings from "./pages/CaregiverEarnings/CaregiverEarnings";
import CaregiverMessages from "./pages/CaregiverMessages/CaregiverMessages";
import CaregiverCalendar from "./pages/CaregiverCalendar/CaregiverCalendar";

// Admin Pages
import AdminDashboard from "./pages/AdminConsole/AdminDashboard";
import AdminCaregivers from "./pages/AdminConsole/AdminCaregivers";
import AdminCaregiverDetails from "./pages/AdminConsole/AdminCaregiverDetails";
import AdminUsers from "./pages/AdminConsole/AdminUsers";
import AdminBookings from "./pages/AdminConsole/AdminBookings";
import AdminPayments from "./pages/AdminConsole/AdminPayments";
import AdminSettings from "./pages/AdminConsole/AdminSettings";
import AdminMarketing from "./pages/AdminConsole/AdminMarketing";
import AdminTraining from "./pages/AdminConsole/AdminTraining";


// ⭐ REPLACE OLD CHATBOT WITH HOPE
import HopeChatbot from "./components/Chatbot";

function App() {
  const location = useLocation();

  /** 
   * Hide layout & chatbot on:
   * - /admin/*
   * - /family/*
   * - /caregiver/*
   * - /login, /register
  */
  const hideLayout =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/family") ||
    location.pathname.startsWith("/caregiver") ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideLayout && <Navbar />}

      <main style={{ minHeight: "75vh" }}>
        <Routes>

          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          <Route path="/caregivers" element={<Listings />} />
          <Route path="/caregiver/:id" element={<CaregiverProfile />} />

          {/* BOOKING */}
          <Route
            path="/booking/:id"
            element={
              <ProtectedRoute role="family">
                <Booking />
              </ProtectedRoute>
            }
          />

          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* CAREGIVER SETUP */}
          <Route
            path="/caregiver/setup"
            element={
              <ProtectedRoute role="caregiver">
                <CaregiverSetup />
              </ProtectedRoute>
            }
          />

          {/* FAMILY DASHBOARD */}
          <Route
            path="/family/dashboard"
            element={
              <ProtectedRoute role="family">
                <FamilyDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/family/profile"
            element={
              <ProtectedRoute role="family">
                <FamilyProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/family/messages"
            element={
              <ProtectedRoute role="family">
                <Messages />
              </ProtectedRoute>
            }
          />

          <Route
            path="/family/support"
            element={
              <ProtectedRoute role="family">
                <Support />
              </ProtectedRoute>
            }
          />

          {/* CAREGIVER DASHBOARD */}
          <Route
            path="/caregiver/dashboard"
            element={
              <ProtectedRoute role="caregiver">
                <CaregiverDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/caregiver/earnings"
            element={
              <ProtectedRoute role="caregiver">
                <CaregiverEarnings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/caregiver/messages"
            element={
              <ProtectedRoute role="caregiver">
                <CaregiverMessages />
              </ProtectedRoute>
            }
          />

          <Route
            path="/caregiver/calendar"
            element={
              <ProtectedRoute role="caregiver">
                <CaregiverCalendar />
              </ProtectedRoute>
            }
          />

          {/* ADMIN ROUTES */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/caregivers"
            element={
              <ProtectedRoute role="admin">
                <AdminCaregivers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/caregiver/:id"
            element={
              <ProtectedRoute role="admin">
                <AdminCaregiverDetails />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="admin">
                <AdminUsers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute role="admin">
                <AdminBookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute role="admin">
                <AdminPayments />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/marketing"
            element={
              <ProtectedRoute role="admin">
                <AdminMarketing />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/settings"
            element={
              <ProtectedRoute role="admin">
                <AdminSettings />
              </ProtectedRoute>
            }
            
          />
          <Route
  path="/admin/training"
  element={
    <ProtectedRoute role="admin">
      <AdminTraining />
    </ProtectedRoute>
  }
/>

        </Routes>
      </main>

      {!hideLayout && <Footer />}

      {/* ⭐ ADD HOPE AI ASSISTANT */}
      {!hideLayout && <HopeChatbot />}
    </>
  );
}

export default App;
