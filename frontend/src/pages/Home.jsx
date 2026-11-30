import { ArrowRight, Play } from "lucide-react";
import heroIllustration from "../assets/00_Hero_Illustration.svg";
import "./Home.css";

function Home() {
  return (
    <main className="home-page">
      {/* Navigation */}
      <header className="home-navbar">
        <a className="brand" href="/">
          <span className="brand-icon">S</span>
          <span>ScholarSphere AI</span>
        </a>

        <nav className="home-nav-links">
          <a href="#scholarships">Scholarships</a>
          <a href="#universities">Universities</a>
          <a href="#planner">Study Planner</a>
          <a href="#counselor">AI Counselor</a>
          <a href="#tracker">Routine Tracker</a>
        </nav>

        <div className="nav-actions">
          <a href="/login" className="login-button">
            Log in
          </a>

          <a href="/register" className="get-started-button">
            Get started
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-label">AI-powered study abroad assistant</div>

          <h1>
            Find your scholarship.
            <br />
            Plan your future abroad.
          </h1>

          <p className="hero-description">
            Discover universities and scholarships that match your profile,
            prepare for IELTS, TOEFL or GRE, draft your SOP and CV, and track
            every deadline - all in one place, built for students in Bangladesh.
          </p>

          <div className="hero-actions">
            <a href="/register" className="primary-hero-button">
              Start for free
              <ArrowRight size={17} />
            </a>

            <a href="#how-it-works" className="secondary-hero-button">
              <Play size={15} />
              See how it works
            </a>
          </div>

          {/* Statistics */}
          <div className="hero-stats">
            <div>
              <strong>500+</strong>
              <span>Scholarships &amp; universities</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>AI counselor</span>
            </div>

            <div>
              <strong>1 place</strong>
              <span>To track applications</span>
            </div>
          </div>
        </div>

        {/* Original UI/UX Illustration */}
        <div className="hero-image-container">
          <img
            src={heroIllustration}
            alt="ScholarSphere AI study abroad and scholarship illustration"
            className="hero-illustration"
          />
        </div>
      </section>

      {/* Notice */}
      <div className="trust-notice">
        AI gives guidance only. Always verify details on official sources.
      </div>
    </main>
  );
}

export default Home;
