import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { API_URL } from "./api";
import "./Register.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
      });

      // Save token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Ask the browser to save or update the password
      if (window.PasswordCredential) {
        try {
          await navigator.credentials.store(
            new window.PasswordCredential({ id: email, password })
          );
        } catch (err) {
          console.log("Could not save credentials:", err.message);
        }
      }

      // Redirect based on role
      const role = res.data.user?.role || res.data.role;

      if (role === "student") {
        navigate("/StudentHome");
      } else if (role === "teacher") {
        navigate("/Home");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError(
        err.response?.data?.message ||
          (err.request ? "Cannot connect to backend server" : "Login failed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rg-page">
      <main className="rg-main">
        <h1>Welcome back.</h1>
        <p className="rg-subtitle">Sign in to your university platform.</p>

        <form className="rg-form" onSubmit={handleLogin}>
          <div className="rg-field">
            <input
              id="email"
              name="email"
              type="email"
              placeholder=" "
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="email">Email</label>
          </div>

          <div className="rg-field">
            <input
              id="password"
              name="password"
              className="rg-has-eye"
              type={showPassword ? "text" : "password"}
              placeholder=" "
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
            <button
              type="button"
              className="rg-eye"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                <circle cx="12" cy="12" r="3" />
                {showPassword && <line x1="3" y1="3" x2="21" y2="21" />}
              </svg>
            </button>
          </div>

          {error && <p className="rg-error" role="alert">{error}</p>}

          <button type="submit" className="rg-submit" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="rg-switch">
          Don't have an account? <Link to="/register">Create yours ›</Link>
        </p>
      </main>
    </div>
  );
}

export default Login;