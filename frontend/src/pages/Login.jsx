import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.message || "Could not log in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <BrandPanel />
      <div className="auth-form-panel">
        <div className="auth-form">
          <h2>Welcome back</h2>
          <p className="lede">Log in to pick up where you left off.</p>

          {error ? <div className="alert-banner">{error}</div> : null}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Logging in…" : "Log in"}
            </button>
          </form>

          <p className="auth-switch">
            New to TaskForge? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export function BrandPanel() {
  return (
    <div className="auth-brand">
      <div className="auth-brand-mark">
        <span className="dot" />
        TaskForge
      </div>
      <div className="auth-brand-headline">
        <h1>
          Build your day <em>one task</em> at a time.
        </h1>
        <p>
          A JWT-secured task workspace with role-based access, built to show off a clean REST
          API underneath a straightforward interface.
        </p>
      </div>
      <div className="auth-brand-footer">
        <div>
          <strong>JWT</strong>
          Auth
        </div>
        <div>
          <strong>RBAC</strong>
          Access
        </div>
        <div>
          <strong>REST</strong>
          API v1
        </div>
      </div>
    </div>
  );
}
