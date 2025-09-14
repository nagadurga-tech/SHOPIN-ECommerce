import React, { useEffect } from 'react';
import './Offers.css';
import exclusive_image from '../Assets/exclusive_image.png';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Offers = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,     // smooth animation speed
      easing: 'ease-in-out',
      once: true,         // animate only once
    });
  }, []);

  return (
    <div className="offers" data-aos="fade-up">
      <div className="offers-left" data-aos="fade-right" data-aos-delay="200">
        <h1 data-aos="zoom-in" data-aos-delay="300">Exclusive</h1>
        <h1 data-aos="zoom-in" data-aos-delay="400">Offers For You</h1>
        <p data-aos="fade-up" data-aos-delay="500">
          ONLY ON BEST SELLERS PRODUCTS
        </p>
        <button data-aos="zoom-in" data-aos-delay="600">Check Now</button>
      </div>

      <div className="offers-right" data-aos="fade-left" data-aos-delay="300">
        <img src={exclusive_image} alt="Exclusive Offer" />
      </div>
    </div>
  );
};

export default Offers;
