import React from "react";
import "../App.css";

function Commissions() {
  return (
    <div className="commissions-page">
      {/* Hero Section */}
      <section className="commissions-hero">
        <h1>Commission <span>Your Story</span></h1>
        <p>
          Turn your memories into timeless art — whether it’s a wedding, a moment, or a portrait,
          I’ll paint it live or create it specially for you.
        </p>
      </section>

      {/* Process Section */}
      <section className="commission-process">
        <h2>The Artistic Process</h2>
        <div className="process-steps">
          <div className="step">
            <span className="step-number">1</span>
            <h3>Share Your Idea</h3>
            <p>Tell me about your vision — an event, a memory, or a feeling you want captured.</p>
          </div>
          <div className="step">
            <span className="step-number">2</span>
            <h3>Concept & Style</h3>
            <p>Together we’ll decide the medium, color palette, and mood that best fits your story.</p>
          </div>
          <div className="step">
            <span className="step-number">3</span>
            <h3>Creation</h3>
            <p>I’ll bring your story to life on canvas — with expressive strokes and heart.</p>
          </div>
          <div className="step">
            <span className="step-number">4</span>
            <h3>Delivery</h3>
            <p>Once complete, your artwork will be carefully packaged and delivered to you.</p>
          </div>
        </div>
      </section>

      {/* Commission Form */}
      <section className="commission-form">
        <h2>Book a Commission</h2>
        <p>Fill out the form below — let’s create something unforgettable together.</p>

        <form>
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
          </div>
          <input type="text" placeholder="Subject or Event" required />
          <textarea placeholder="Describe your idea or event..." rows="5" required></textarea>
          <button type="submit" className="btn-primary">Submit Request</button>
        </form>
      </section>

      {/* Final Quote */}
      <section className="commission-quote">
        <blockquote>
          “Art is not what you see, but what you make others see.”  
        </blockquote>
        <p>— Edgar Degas</p>
      </section>
    </div>
  );
}

export default Commissions;
