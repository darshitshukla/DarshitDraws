import React from "react";
import "../App.css";

function About() {
  return (
    <div className="about-page">
      {/* Intro Section */}
      <section className="about-hero">
        <div className="about-hero-text">
          <h1>About <span>DarshitDraws</span></h1>
          <p>
            I’m <strong>Darshit</strong>, an artist who believes that every stroke of a brush
            can narrate an untold emotion. My journey began with simple sketches and grew
            into capturing moments live — especially at weddings and celebrations where
            stories unfold in real time.
          </p>
        </div>
        <div className="about-hero-img">
          <img src="/images/about.jpeg" alt="Artist at Work" />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="art-philosophy">
        <h2>My Art Philosophy</h2>
        <p>
          Art isn’t just about what we see — it’s about what we <em>feel</em>.  
          My paintings are inspired by fleeting glances, unsaid words, and emotions that
          often go unnoticed. I aim to immortalize those moments through expressive color,
          texture, and light.
        </p>
      </section>

      {/* Timeline / Journey Section */}
      <section className="journey-section">
        <h2>Journey of Strokes</h2>
        <div className="timeline">
          <div className="timeline-item">
            <span className="year">2018</span>
            <p>Started sketching portraits and experimenting with watercolor textures.</p>
          </div>
          <div className="timeline-item">
            <span className="year">2020</span>
            <p>Explored live painting and began illustrating intimate wedding stories.</p>
          </div>
          <div className="timeline-item">
            <span className="year">2023</span>
            <p>Founded <strong>DarshitDraws</strong> — a personal brand for expressive art & live wedding paintings.</p>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="about-quote">
        <blockquote>
          “Art is the bridge between what we feel and what we can’t say.”
        </blockquote>
        <p>Let’s create something timeless together.</p>
      </section>
    </div>
  );
}

export default About;
