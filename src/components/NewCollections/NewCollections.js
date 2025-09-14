import React, { useEffect } from 'react';
import './NewCollections.css';
import new_collection from '../Assets/new_collections';
import Item from '../Item/Item';
import AOS from 'aos';
import 'aos/dist/aos.css';

const NewCollections = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,       // Animation speed
      easing: 'ease-in-out',
      once: true,          // Run only once
      mirror: false,       // Don't repeat on scroll back
    });
  }, []);

  return (
    <div className="new-collections" data-aos="fade-up">
      <h1 data-aos="zoom-in" data-aos-delay="100">New Collections</h1>
      <hr data-aos="fade-right" data-aos-delay="200" />
      <div className="collections">
        {new_collection.map((item, i) => (
          <div key={i} data-aos="fade-up" data-aos-delay={i * 100}>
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

export default NewCollections;
