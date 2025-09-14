import React, { useEffect } from 'react';
import './DescriptionBox.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

const DescriptionBox = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,       // Animation duration
      easing: 'ease-in-out',
      once: true,          // Only animate once
      mirror: false,       // Don’t animate again on scroll up
    });
  }, []);

  return (
    <div className="descriptionbox" data-aos="fade-up">
      {/* Tabs Section */}
      <div className="descripationbox-navigator" data-aos="fade-down">
        <div className="descripationbox-nav-box">Description</div>
        <div className="descripationbox-nav-box fade">Reviews (122)</div>
      </div>

      {/* Content Section */}
      <div className="descripationbox-description" data-aos="zoom-in">
        <p>
          An e-commerce website is an online store that facilitates the buying 
          and selling of products, services, or digital goods over the internet.
          It functions as a virtual storefront where customers can browse items,
          add them to a digital shopping cart, and complete secure electronic transactions, 
          acting as a digital equivalent to a physical shop. These websites enable businesses to
          reach customers anytime, anywhere, managing orders, payments, shipping, and 
          customer service digitally.
        </p>
        <p data-aos="fade-up">
          Customers can shop 24/7 without having to visit a physical store.
          People can easily compare prices and styles from various brands and designers in one place.
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
