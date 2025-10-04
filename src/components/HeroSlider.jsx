import React, { useEffect, useState } from 'react';
import './HeroSlider.css';
import img1 from './3.jpg';
import img2 from './4.jpeg';
import img3 from './5.jpeg';
import img4 from './6.jpeg';

const images = [img1, img2, img3, img4];

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="hero-slider">
      <div
        className="slides"
        style={{ transform: `translateX(-${currentIndex * 100}vw)` }}
      >
        {images.map((img, index) => (
          <div className="slide" key={index}>
            <img src={img} alt={`Slide ${index + 1}`} />
          </div>
        ))}
      </div>

      <button className="arrow prev" onClick={goToPrev}>
        &#8592;
      </button>
      <button className="arrow next" onClick={goToNext}>
        &#8594;
      </button>

      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === currentIndex ? 'active' : ''}`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
