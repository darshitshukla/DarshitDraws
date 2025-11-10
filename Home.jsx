import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to <span>DarshitDraws</span></h1>
          <p className="hero-subtitle">
            Capturing emotions, stories, and fleeting moments — one stroke at a time.
          </p>
          <div className="hero-buttons">
            <Link to="/gallery" className="btn-primary">View Gallery</Link>
            <Link to="/commissions" className="btn-outline">Book a Live Painting</Link>
          </div>
        </div>
      </section>

      {/* About Snippet */}
      <section className="about-snippet">
        <h2>Art that Speaks</h2>
        <p>
          Every piece I create holds a story — drawn with passion, emotion, and precision.
          Whether it’s a live wedding painting or a personal commission, I aim to turn moments
          into timeless art.
        </p>
        <Link to="/about" className="btn-text">Know More →</Link>
      </section>

      {/* Featured Gallery */}
      <section className="featured-gallery">
        <h2>Featured Creations</h2>
        <div className="gallery-grid">
          <img src="/images/art1.jpeg" alt="Art 1" />
          <img src="/images/art5.jpeg" alt="Art 2" />
          <img src="/images/art3.jpeg" alt="Art 3" />
          <img src="/images/art4.jpeg" alt="Art 4" />
        </div>
        <Link to="/gallery" className="btn-primary">See Full Gallery</Link>
      </section>

      {/* Quote Section */}
      <section className="quote-section">
        <blockquote>
          “Art enables us to find ourselves and lose ourselves at the same time.”  
        </blockquote>
        <span>— Thomas Merton</span>
      </section>
    </div>
  );
}

export default Home;
