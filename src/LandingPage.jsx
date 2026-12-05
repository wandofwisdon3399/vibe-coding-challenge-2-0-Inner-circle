"use client";

import heroImg from "./assets/landing-hero.jpg";
import ballImg from "./assets/landing-ball.jpg";

export default function LandingPage({ onSignIn }) {
  return (
    <div className="lnd-page">
      <div className="lnd-shell">
        <header className="lnd-nav">
          <button type="button" className="lnd-brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="lnd-brand-mark">S</div>
            <div className="lnd-brand-text">
              <strong>SPORTSYNC</strong>
              <span>ACADEMY</span>
            </div>
          </button>

          <nav className="lnd-links" aria-label="Primary">
            <a href="#home" className="active">Home</a>
            <a href="#features">About</a>
            <a href="#sports">Our Sports</a>
            <a href="#features">Player Development</a>
            <a href="#cta">Contact</a>
          </nav>

          <button type="button" className="lnd-signin-btn" onClick={onSignIn}>
            Sign In <span>→</span>
          </button>
        </header>

        <section id="home" className="lnd-hero">
          <div>
            <div className="lnd-eyebrow">SPORTSYNC ACADEMY</div>
            <h1 className="lnd-hero-title">
              <span>BUILD</span>
              CHAMPIONS.
            </h1>
            <p className="lnd-hero-sub">Track. Train. Excel.</p>

            <a href="#features" className="lnd-pill-cta" style={{ textDecoration: "none" }}>
              Explore Our Academy
              <span className="lnd-pill-circle">→</span>
            </a>

            <div className="lnd-stats-bar">
              <div className="lnd-stat">
                <div className="lnd-stat-icon">👥</div>
                <div>
                  <strong>248+</strong>
                  <small>Players Registered</small>
                </div>
              </div>
              <div className="lnd-stat">
                <div className="lnd-stat-icon">🏆</div>
                <div>
                  <strong>12+</strong>
                  <small>Tournaments Hosted</small>
                </div>
              </div>
              <div className="lnd-stat">
                <div className="lnd-stat-icon">📈</div>
                <div>
                  <strong>95%</strong>
                  <small>Player Progress Rate</small>
                </div>
              </div>
            </div>
          </div>

          <div className="lnd-hero-visual">
            <span className="lnd-hero-watermark" aria-hidden="true">SP</span>
            <img
              className="lnd-hero-img"
              src={heroImg.src || heroImg}
              alt="Football player in action at SportSync Academy"
            />
          </div>
        </section>

        <section id="features" className="lnd-features">
          <div>
            <div className="lnd-eyebrow">OUR FEATURES</div>
            <h2 className="lnd-section-title">
              More Than an
              <br />
              Academy.
            </h2>
            <p className="lnd-section-copy">
              A complete platform to nurture talent, track progress and build a winning culture.
            </p>
            <button type="button" className="lnd-pill-cta" onClick={onSignIn}>
              Learn More
              <span className="lnd-pill-circle">→</span>
            </button>
          </div>

          <div className="lnd-feature-grid">
            <article className="lnd-feature-card">
              <div className="lnd-feature-icon">👥</div>
              <h3>Player Management</h3>
              <p>Manage your squad with ease.</p>
            </article>
            <article className="lnd-feature-card">
              <div className="lnd-feature-icon">📊</div>
              <h3>Performance Tracking</h3>
              <p>Monitor progress in real-time.</p>
            </article>
            <article className="lnd-feature-card">
              <div className="lnd-feature-icon">📅</div>
              <h3>Attendance Analytics</h3>
              <p>Stay updated, always.</p>
            </article>
            <article className="lnd-feature-card">
              <div className="lnd-feature-icon">🏆</div>
              <h3>Match Management</h3>
              <p>Organize and track matches effortlessly.</p>
            </article>
          </div>
        </section>

        <section id="sports" className="lnd-sports">
          <div className="lnd-media-card">
            <img
              src={ballImg.src || ballImg}
              alt="Play. Progress. Perform."
            />
            <div className="lnd-media-overlay">
              <span className="lnd-play-dot" aria-hidden="true">▶</span>
              <strong>Play. Progress. Perform.</strong>
            </div>
          </div>

          <div>
            <div className="lnd-eyebrow">OUR SPORTS</div>
            <h2 className="lnd-section-title">
              Multiple Sports.
              <br />
              One Academy.
            </h2>
            <div className="lnd-sport-icons">
              <span className="lnd-sport-chip">⚽ Football</span>
              <span className="lnd-sport-chip">🏀 Basketball</span>
              <span className="lnd-sport-chip">🏏 Cricket</span>
              <span className="lnd-sport-chip">🏸 Badminton</span>
              <span className="lnd-sport-chip">🎾 Tennis</span>
              <span className="lnd-sport-chip">🏐 Volleyball</span>
            </div>
          </div>
        </section>

        <section id="cta" className="lnd-cta-banner">
          <div className="lnd-cta-left">
            <div className="lnd-cta-trophy">🏆</div>
            <div>
              <h2>Let&apos;s Build Champions Together.</h2>
              <p>Join SportSync Academy and be part of a winning journey.</p>
            </div>
          </div>

          <button type="button" className="lnd-cta-btn" onClick={onSignIn}>
            Access Platform <span>→</span>
          </button>
        </section>
      </div>
    </div>
  );
}
