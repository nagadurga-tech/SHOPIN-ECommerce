import React, { useEffect } from 'react';
import './NewsLetter.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

const NewsLetter = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,      // Smooth animation speed
      easing: 'ease-in-out',
      once: true,          // Animate only once
    });
  }, []);

  return (
    <div className="newsletter" data-aos="fade-up">
      <h1 data-aos="zoom-in" data-aos-delay="100">
        Get exclusive Offers On Your Email
      </h1>
      <p data-aos="fade-right" data-aos-delay="200">
        Subscribe to our newsletter and stay updated
      </p>
      <div className="newsletter-box" data-aos="fade-up" data-aos-delay="300">
        <input type="email" placeholder="Your Email ID" />
        <button data-aos="zoom-in" data-aos-delay="400">Subscribe</button>
      </div>
    </div>
  );
};

export default NewsLetter;
