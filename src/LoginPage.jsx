"use client";

import { useState } from "react";

const AUTH_URL = "/api/auth";

const DEMO_ACCOUNTS = [
  { role: "Coach (Football & Basketball)", username: "coach.rahul@sample.test", password: "SamplePass123!" },
  { role: "Scout (Read-only Ready Players)", username: "scout.meera@sample.test", password: "SamplePass123!" },
  { role: "Player (Aarav Sharma · Ready)", username: "sa-0107", password: "SamplePass123!" },
];

export default function LoginPage({ onLogin, onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showLostHint, setShowLostHint] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${AUTH_URL}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const text = await response.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(
          `Unexpected server response (HTTP ${response.status}). Make sure the backend is running (npm run server).`
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            (response.status >= 500
              ? "Cannot reach the backend server. Make sure it is running (npm run server)."
              : "Login failed.")
        );
      }

      onLogin(data.user);
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="lp-page">
      <aside className="lp-visual lp-quote-panel">
        <div className="lp-quote-body">
          <blockquote className="lp-quote-text">
            &ldquo;Be the athlete no one wants to compete against.&rdquo;
          </blockquote>
          <span className="lp-quote-rule" aria-hidden="true" />
        </div>

        <div className="lp-visual-footer">
          <div className="lp-logo">
            <span className="lp-logo-mark">S</span>
            <strong>SportSync</strong>
          </div>
          <span className="lp-copy">© 2026 SportSync Academy</span>
        </div>
      </aside>

      <main className="lp-form-side">
        <header className="lp-top">
          <div>
            <strong>SportSync Academy</strong>
          </div>
          {onBack ? (
            <button type="button" className="lp-back-btn" onClick={onBack}>
              ← Back to Home
            </button>
          ) : (
            <span>Academy Management Platform</span>
          )}
        </header>

        <div className="lp-form-wrap">
          <h1>
            Welcome, login to
            <br />
            your account.
          </h1>

          <form onSubmit={handleSubmit} className="lp-form">
            <label htmlFor="lp-username">Username, email or Player ID</label>
            <input
              id="lp-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="name@domain.com or SA-0001"
              autoComplete="username"
              required
            />

            <label htmlFor="lp-password">Password</label>
            <div className="lp-password">
              <input
                id="lp-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="lp-toggle"
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && (
              <div className="lp-error" role="alert">
                {error}
              </div>
            )}

            <div className="lp-actions">
              <button className="lp-submit" type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Sign In Here"}
              </button>

              <button
                type="button"
                className="lp-lost"
                onClick={() => setShowLostHint((value) => !value)}
              >
                Lost your password?
              </button>
            </div>

            {showLostHint && (
              <p className="lp-hint">
                Online password reset is not available yet. Please ask your
                Head Coach (Admin) to help you get back in.
              </p>
            )}
          </form>

          <div className="lp-demo-box">
            <div className="lp-demo-head">
              <strong>Demo Accounts</strong>
              <span>Click to fill credentials</span>
            </div>
            <div className="lp-demo-list">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.username}
                  type="button"
                  className="lp-demo-item"
                  onClick={() => {
                    setUsername(acc.username);
                    setPassword(acc.password);
                    setError("");
                  }}
                >
                  <strong>{acc.role}</strong>
                  <span>{acc.username} · {acc.password}</span>
                </button>
              ))}
            </div>
            <p className="lp-demo-note">
              Head Coach (Admin) uses the account created during initial setup.
            </p>
          </div>
        </div>

        <footer className="lp-bottom">
          <span>Secure access to your academy workspace</span>
        </footer>
      </main>
    </div>
  );
}
