import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow">Curated for students, readers, and dreamers</span>
        <h1>Your next favorite book lives here.</h1>
        <p>
          Discover inspiring fiction, career-shaping technology books, personal growth
          classics, and bestselling reads in one modern online bookstore.
        </p>
        <div className="hero-actions">
          <Link to="/books" className="primary-btn">
            Explore Collection
          </Link>
          <Link to="/register" className="ghost-btn">
            Create Account
          </Link>
        </div>
      </div>

      <div className="hero-card">
        <div className="hero-stat">
          <strong>500+</strong>
          <span>Readers served</span>
        </div>
        <div className="hero-stat">
          <strong>4.8/5</strong>
          <span>Average book rating</span>
        </div>
        <div className="hero-stat">
          <strong>24h</strong>
          <span>Fast order processing</span>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
