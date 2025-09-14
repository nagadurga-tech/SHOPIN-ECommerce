import React, { useEffect } from 'react';
import './Item.css';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Item = (props) => {
  useEffect(() => {
    AOS.init({
      duration: 800,       // Animation speed
      easing: 'ease-in-out',
      once: true,          // Run only once
      mirror: false,       // Don't repeat on scroll back
    });
  }, []);

  return (
    <div className="item" data-aos="fade-up" data-aos-delay="150">
      <Link to={`/product/${props.id}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <img src={props.image} alt={props.name} />
      </Link>
      <p>{props.name}</p>
      <div className="item-prices">
        <div className="item-prices-new">${props.new_price}</div>
        <div className="item-prices-old">${props.old_price}</div>
      </div>
    </div>
  );
};

export default Item;
