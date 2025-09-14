import React, { useContext, useEffect } from 'react';
import './ProductDisplay.css';
import star_icon from '../Assets/star_icon.png';
import star_dull_icon from '../Assets/star_dull_icon.png';
import { ShopContext } from '../../Context/ShopContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);

  useEffect(() => {
    AOS.init({
      duration: 1200,   // smooth transition
      easing: 'ease-in-out',
      once: true,       // run once per scroll
    });
  }, []);

  return (
    <div className="productdisplay" data-aos="fade-up">
      {/* LEFT SIDE */}
      <div className="productdisplay-left" data-aos="fade-right">
        <div className="productdisplay-img-list" data-aos="zoom-in" data-aos-delay="200">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-img" data-aos="zoom-in" data-aos-delay="400">
          <img className="productdisplay-main-img" src={product.image} alt="" />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="productdisplay-right" data-aos="fade-left">
        <h1 data-aos="fade-up">{product.name}</h1>
        
        <div className="productdisplay-right-star" data-aos="zoom-in" data-aos-delay="200">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
          <p>(112)</p>
        </div>

        <div className="productdisplay-right-price" data-aos="fade-up" data-aos-delay="300">
          <div className="productdisplay-right-price-old">${product.old_price}</div>
          <div className="productdisplay-right-price-new">${product.new_price}</div>
        </div>

        <div className="productdisplay-right-description" data-aos="fade-up" data-aos-delay="400">
          A lightweight, usually knitted pullover shirt, close-fitting with 
          a round neckline and short sleeves, worn as an undershirt or outer garment.
        </div>

        <div className="productdisplay-right-size" data-aos="fade-up" data-aos-delay="500">
          <h1>Select Size</h1>
          <div className="productdisplay-right-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>

        <button 
          onClick={() => addToCart(product.id)} 
          data-aos="zoom-in" 
          data-aos-delay="600"
        >
          ADD TO CART
        </button>

        <p className="productdisplay-right-category" data-aos="fade-up" data-aos-delay="700">
          <span>Category :</span> Women, T-Shirt, Crop-Top
        </p>
        <p className="productdisplay-right-category" data-aos="fade-up" data-aos-delay="800">
          <span>Tags :</span> Modern, Latest
        </p>
      </div>
    </div>
  );
};

export default ProductDisplay;
