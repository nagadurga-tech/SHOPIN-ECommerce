import React, { useEffect } from "react";
import "./Breadcrum.css";
import arrow_icon from "../Assets/arrow.png";
import AOS from "aos";
import "aos/dist/aos.css";

const Breadcrum = ({ product }) => {
  useEffect(() => {
    AOS.init({
      duration: 800, 
      easing: "ease-in-out",
      once: true, 
    });
  }, []);

  return (
    <div className="breadcrum" data-aos="fade-down">
      <span data-aos="fade-right" data-aos-delay="100">HOME</span>
      <img src={arrow_icon} alt="arrow" data-aos="zoom-in" data-aos-delay="200" />
      <span data-aos="fade-right" data-aos-delay="300">SHOP</span>
      <img src={arrow_icon} alt="arrow" data-aos="zoom-in" data-aos-delay="400" />
      <span data-aos="fade-right" data-aos-delay="500">{product.category}</span>
      <img src={arrow_icon} alt="arrow" data-aos="zoom-in" data-aos-delay="600" />
      <span data-aos="fade-right" data-aos-delay="700">{product.name}</span>
    </div>
  );
};

export default Breadcrum;
