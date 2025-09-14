import React, { useContext, useEffect } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';
import AOS from 'aos';
import 'aos/dist/aos.css';

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } =
    useContext(ShopContext);

  useEffect(() => {
    AOS.init({
      duration: 800,       // Animation duration
      easing: 'ease-in-out', // Smooth easing
      once: true,          // Only animate once
      mirror: false,       // Don’t repeat on scroll up
    });
  }, []);

  return (
    <div className="cartitems" data-aos="fade-up">
      {/* Header Row */}
      <div className="cartitems-formats-main" data-aos="fade-down">
        <p>Product</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {/* Cart Items */}
      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div
              key={e.id}
              className="cartitems-format cartitems-formats-main"
              data-aos="zoom-in-up"
            >
              <img src={e.image} alt="" className="cartitems-product-icon" />
              <p>{e.name}</p>
              <p>${e.new_price}</p>
              <button className="cartitems-quantity">
                {cartItems[e.id]}
              </button>
              <p>${e.new_price * cartItems[e.id]}</p>
              <img
                className="cartitems-remove-icon"
                src={remove_icon}
                onClick={() => {
                  removeFromCart(e.id);
                }}
                alt="remove"
              />
            </div>
          );
        }
        return null;
      })}

      {/* Totals + Promo Section */}
      <div className="cartitems-down" data-aos="fade-up">
        <div className="cartitems-total" data-aos="flip-left">
          <h1>Cart Totals</h1>
          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>${getTotalCartAmount()}</h3>
            </div>
          </div>
          <button data-aos="zoom-in">PROCEED TO CHECKOUT</button>
        </div>

        <div className="cartitems-promocode" data-aos="fade-left">
          <p>If you have a promo code, enter it here:</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder="Promo code" />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
