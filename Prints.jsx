import React, { useState } from "react";
import "../App.css";

function Prints() {
  const [selectedPrint, setSelectedPrint] = useState(null);

  const prints = [
    {
      id: 1,
      src: "/images/art1.jpeg",
      title: "हरि हर",
      price: "₹1,500",
      description:
        "A soft golden hour captured in minimal strokes — the beauty of fading sunlight and quiet skies.",
    },
    {
      id: 2,
      src: "/images/art3.jpeg",
      title: "Serene Bloom",
      price: "₹3,000",
      description:
        "Inspired by spring mornings — a gentle reminder that growth can be both bold and calm.",
    },
    {
      id: 3,
      src: "/images/art4.jpeg",
      title: "मनमहेश",
      price: "₹2,200",
      description:
        "A soothing blue composition reflecting the rhythm of waves and the calm of solitude.",
    },
    {
      id: 4,
      src: "/images/print4.jpg",
      title: "Silent Horizon",
      price: "₹2,800",
      description:
        "A tranquil meeting of land and sky — painted in subtle gradients and thoughtful tones.",
    },
  ];

  return (
    <div className="prints-page">
      {/* Hero Section */}
      <section className="prints-hero">
        <h1>Art Prints</h1>
        <p>Own a piece of DarshitDraws — crafted with emotion, printed with precision.</p>
      </section>

      {/* Prints Grid */}
      <section className="prints-gallery">
        {prints.map((print) => (
          <div
            key={print.id}
            className="print-card"
            onClick={() => setSelectedPrint(print)}
          >
            <img src={print.src} alt={print.title} />
            <div className="print-overlay">
              <h3>{print.title}</h3>
              <p>{print.price}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Modal Section */}
      {selectedPrint && (
        <div className="modal-overlay" onClick={() => setSelectedPrint(null)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()} // Prevent closing on inner click
          >
            <img
              src={selectedPrint.src}
              alt={selectedPrint.title}
              className="modal-image"
            />
            <div className="modal-info">
              <h2>{selectedPrint.title}</h2>
              <p className="modal-price">{selectedPrint.price}</p>
              <p className="modal-description">{selectedPrint.description}</p>
              <button className="btn-primary" onClick={() => setSelectedPrint(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Quote */}
      <section className="prints-quote">
        <blockquote>“Every print carries a soul of its own.”</blockquote>
      </section>
    </div>
  );
}

export default Prints;
