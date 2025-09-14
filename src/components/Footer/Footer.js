import React, { useEffect } from 'react';
import './Footer.css';
import footer_logo from '../Assets/logo.png';
import instagram_icon from '../Assets/instagram_icon.png';
import pintester_icon from '../Assets/pintester_icon.png';
import whatsapp_icon from '../Assets/whatsapp_icon.png';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Footer = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,       // Animation speed
      easing: 'ease-in-out',
      once: true,          // Animate only once
    });
  }, []);

  return (
    <div className="footer" data-aos="fade-up">
      {/* Logo */}
      <div className="footer-logo" data-aos="zoom-in">
        <img src={footer_logo} alt="logo" />
        <p>SHOPIN</p>
      </div>

      {/* Links */}
      <ul className="footer-links" data-aos="fade-up" data-aos-delay="200">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      {/* Social Icons */}
      <div className="footer-social-icon" data-aos="fade-up" data-aos-delay="400">
        <div className="footer-icons-container" data-aos="zoom-in" data-aos-delay="500">
          <img src={instagram_icon} alt="instagram" />
        </div>
        <div className="footer-icons-container" data-aos="zoom-in" data-aos-delay="600">
          <img src={pintester_icon} alt="pintester" />
        </div>
        <div className="footer-icons-container" data-aos="zoom-in" data-aos-delay="700">
          <img src={whatsapp_icon} alt="whatsapp" />
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-copyright" data-aos="fade-up" data-aos-delay="800">
        <hr />
        <p>Copyright ©2025 - All rights Reserved</p>
      </div>
    </div>
  );
};

export default Footer;
