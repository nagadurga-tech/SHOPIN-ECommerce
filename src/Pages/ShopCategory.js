import React, { useContext,useEffect } from 'react';
import './CSS/ShopCategory.css';
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from '../components/Assets/dropdown_icon.png';
import Item from "../components/Item/Item";
import AOS from 'aos';
import 'aos/dist/aos.css';
const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  useEffect(() => {
    AOS.init({
      duration: 1200,   // smooth transition
      easing: 'ease-in-out',
      once: true,       // run once per scroll
    });
  }, []);
  return (
    <div className="shop-category">
      {/* Banner */}
      <img className="shopcategory-banner" src={props.banner} alt="" />

      {/* Sorting + Info */}
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>

      {/* Products Grid */}
      <div className="shopcategory-products">
        {all_product.map((item, i) => {
          if (props.category === item.category) {
            return (
              <Item
                key={i}
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            );
          } else {
            return null;
          }
        })}
      </div>

      {/* Load More */}
      <div className="shopcategory-loadmore">Explore More</div>
    </div>
  );
};

export default ShopCategory;
