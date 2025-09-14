import React, { useEffect } from "react";
import "./Hero.css";
import hand_icon from "../Assets/hand_icon.png";
import arrow_icon from "../Assets/arrow.png";
import hero_image from "../Assets/hero_image.png";
import AOS from "aos";
import "aos/dist/aos.css";

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,       // smoother animation (1s)
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);

  return (
    <div className="hero">
      {/* Left Section */}
      <div className="hero-left" data-aos="fade-right">
        <h2 data-aos="fade-down" data-aos-delay="200">
          NEW ARRIVALS ONLY
        </h2>
        <div>
          <div
            className="hero-hand-icon"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <p>New</p>
            <img src={hand_icon} alt="hand icon" />
          </div>
          <p data-aos="fade-up" data-aos-delay="600">Collections</p>
          <p data-aos="fade-up" data-aos-delay="800">for Everyone</p>
        </div>

        <div className="hero-latest-btn" data-aos="flip-up" data-aos-delay="1000">
          <span>Latest Collection</span>
          <img src={arrow_icon} alt="arrow" />
        </div>
      </div>

      {/* Right Section */}
      <div className="hero-right" data-aos="fade-left" data-aos-delay="500">
        <img src={hero_image} alt="hero" />
      </div>
    </div>
  );
};

export default Hero;
