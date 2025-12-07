// src/pages/Gallery.jsx
import React, { useState } from "react";
import "./Gallery.css";

const galleryItems = [
  {
    id: 1,
    src: "/gallery/cruise1.jpg",
    title: "Cruise – Ocean View",
    caption: "Shot from the ship at night on the relaxation",
  },
  {
    id: 2,
    src: "/gallery/cruise2.jpg",
    title: "Cruise – On Deck",
    caption:
      "Another cruise photo from the deck. This one’s more about the vibe than anything else.",
  },
  {
    id: 3,
    src: "/gallery/computer.jpg",
    title: "My Dev Setup",
    caption:
      "Where all of this CS601 work actually happens: VS Code, multiple projects open, and plenty of tabs.",
  },
  {
    id: 4,
    src: "/gallery/football.jpg",
    title: "Game Time",
    caption:
      "Football photo to break up all the tech stuff and show a bit of real life outside the screen.",
  },
];

const GalleryPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const total = galleryItems.length;
  const current = galleryItems[currentIndex];

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  const jumpTo = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="section gallery-page">
      <h1>Photo Gallery</h1>
      <p className="lead">
        Some photos of me and the wife. I love to cruise, game, and watch
        Commanders Football!
      </p>

      <div className="carousel">
        {/* Caption area */}
        <div className="carousel-caption-top">
          <h2>{current.title}</h2>
          <p>{current.caption}</p>
        </div>

        {/* Image + arrows */}
        <div className="carousel-image-wrapper">
          <button
            type="button"
            className="arrow-button arrow-left"
            onClick={goPrev}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <img
            src={current.src}
            alt={current.title}
            className="carousel-image"
          />

          <button
            type="button"
            className="arrow-button arrow-right"
            onClick={goNext}
            aria-label="Next photo"
          >
            ›
          </button>
        </div>

        {/* “Photo X of Y” + dots */}
        <div className="carousel-meta">
          <span className="carousel-count">
            Photo {currentIndex + 1} of {total}
          </span>

          <div className="carousel-dots">
            {galleryItems.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === currentIndex ? "dot dot-active" : "dot"}
                onClick={() => jumpTo(index)}
                aria-label={`Go to photo ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GalleryPage;
