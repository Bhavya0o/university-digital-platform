import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { API_URL } from "./api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Ask the browser to save the login (supported in Chrome and Edge)
  const saveToBrowser = async (id, pass) => {
    if (!window.PasswordCredential) return;
    try {
      const credential = new window.PasswordCredential({ id, password: pass });
      await navigator.credentials.store(credential);
    } catch (err) {
      console.log("Could not save credentials:", err.message);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);
    const cleanEmail = email.trim().toLowerCase();

    try {
      const res = await axios.post(`${API_URL}/api/auth/register`, {
        name: name.trim(),
        email: cleanEmail,
        password,
        role,
      });

      if (res.data.success) {
        await saveToBrowser(cleanEmail, password);
        navigate("/login");
      } else {
        setError(res.data.message || "Registration failed.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Cannot connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rg-page">
      <main className="rg-main">
        <h1>Create your account.</h1>
        <p className="rg-subtitle">One account for your university platform.</p>

        <form className="rg-form" onSubmit={handleRegister}>
          <div className="rg-segment" role="radiogroup" aria-label="Role">
            {["student", "teacher"].map((item) => (
              <label key={item} className={role === item ? "active" : ""}>
                <input
                  type="radio"
                  name="role"
                  value={item}
                  checked={role === item}
                  onChange={(e) => setRole(e.target.value)}
                />
                {item === "student" ? "Student" : "Teacher"}
              </label>
            ))}
          </div>

          <div className="rg-field">
            <input
              id="name"
              name="name"
              type="text"
              placeholder=" "
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <label htmlFor="name">Full name</label>
          </div>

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
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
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

          <p className="rg-hint">Use at least 6 characters.</p>

          {error && <p className="rg-error" role="alert">{error}</p>}

          <button type="submit" className="rg-submit" disabled={loading}>
            {loading ? "Creating account…" : "Continue"}
          </button>
        </form>

        <p className="rg-switch">
          Already have an account? <Link to="/login">Sign in ›</Link>
        </p>
      </main>
    </div>
  );
}

export default Register;