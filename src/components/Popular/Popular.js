import React, { useEffect } from 'react';
import './Popular.css';
import data_product from '../Assets/data.js';
import Item from '../Item/Item';   
import AOS from 'aos';
import 'aos/dist/aos.css';

const Popular = () => {
  useEffect(() => {
    AOS.init({
      duration: 1200,  // smooth speed
      easing: 'ease-in-out',
      once: true,      // animate only once
    });
  }, []);

  return (
    <div className="popular" data-aos="fade-up">
      <h1 data-aos="zoom-in" data-aos-delay="200">POPULAR IN WOMEN</h1>
      <hr data-aos="fade-right" data-aos-delay="300" />
      <div className="popular-items">
        {data_product.map((item, i) => (
          <div key={i} data-aos="zoom-in" data-aos-delay={i * 150}>
            <Item
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Popular;
