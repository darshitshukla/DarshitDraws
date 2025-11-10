import React, { useState } from "react";
import "../App.css";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    "/images/art1.jpeg",
    "/images/art2.jpeg",
    "/images/art3.jpeg",
    "/images/art4.jpeg",
    "/images/art5.jpeg",
    "/images/art6.jpeg",
    "/images/art7.jpeg",
    "/images/art8.jpeg",
  ];

  return (
    <div className="gallery-page">
      <h1 className="gallery-title">Art Gallery</h1>
      <p className="gallery-subtext">Click on a painting to view in full size</p>

      <div className="gallery-grid-page">
        {images.map((src, index) => (
          <div key={index} className="gallery-item" onClick={() => setSelectedImage(src)}>
            <img src={src} alt={`Artwork ${index + 1}`} />
          </div>
        ))}
      </div>

      {/* Modal for Full Image View */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImage} alt="Full Artwork" className="full-image" />
            <button className="close-btn" onClick={() => setSelectedImage(null)}>
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
