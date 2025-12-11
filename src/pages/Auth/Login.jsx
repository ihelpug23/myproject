import { useState } from "react";
import "./Login.css";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("userId", res.data.user.id);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      const role = res.data.user.role;

      alert(`Logged in as ${role.toUpperCase()}`);

      if (role === "admin") navigate("/admin");
      else if (role === "caregiver") navigate("/caregiver/dashboard");
      else navigate("/family/dashboard");

    } catch (err) {
      console.error("LOGIN ERROR:", err);
      alert("Invalid login credentials");
    }
  };

  return (
    <div className="auth-background">
      <div className="auth-card">
        <h2>Login to iHelp</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="extras">
          <a href="/forgot-password">Forgot Password?</a>
          <a href="/register">Don’t have an account? Sign Up</a>
        </div>
      </div>
    </div>
  );
}
