import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, clearCart, updateQuantity } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const placeOrder = () => {
    if (cart.length === 0) {
      showToast("Your cart is empty!");
      return;
    }
    showToast("Order placed successfully! Redirecting...");
    clearCart();
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  return (
    <section className="cart-page-amazon">
      <div className="cart-container">
        
        {/* Left Column: Cart Items */}
        <div className="cart-main">
          <h2>Shopping Cart</h2>
          <span className="price-label">Price</span>
          <div className="cart-divider"></div>
          
          {cart.length === 0 ? (
            <div className="empty-cart-message">
              <h3>Your Café Vanté Cart is empty.</h3>
              <p>Check out our <a href="/coffee">Menu</a> to add items.</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <motion.div 
                key={idx}
                className="amazon-cart-item"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="item-image-wrapper">
                  <img src={item.img || "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500"} alt={item.name} />
                </div>
                
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-stock">In stock</p>
                  <p className="item-gift">
                    <input type="checkbox" id={`gift-${idx}`} /> 
                    <label htmlFor={`gift-${idx}`}>This will be a gift</label>
                  </p>
                  
                  <div className="item-actions">
                    <select 
                      value={item.quantity} 
                      onChange={(e) => updateQuantity(idx, parseInt(e.target.value))}
                      className="quantity-select"
                    >
                      {[...Array(10).keys()].map(n => (
                        <option key={n+1} value={n+1}>Qty: {n+1}</option>
                      ))}
                    </select>
                    <span className="action-divider">|</span>
                    <button className="text-link-btn" onClick={() => removeFromCart(idx)}>Delete</button>
                    <span className="action-divider">|</span>
                    <button className="text-link-btn">Save for later</button>
                  </div>
                </div>
                
                <div className="item-price">
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
              </motion.div>
            ))
          )}
          
          {cart.length > 0 && (
            <div className="cart-subtotal-bottom">
              Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''}): <strong>₹{total}</strong>
            </div>
          )}
        </div>

        {/* Right Column: Checkout Box */}
        {cart.length > 0 && (
          <div className="cart-sidebar">
            <div className="checkout-box">
              <div className="free-shipping-msg">
                <span className="check-icon">✓</span>
                Your order is eligible for FREE Delivery.
              </div>
              <h3 className="checkout-subtotal">
                Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''}): <br/>
                <strong>₹{total}</strong>
              </h3>
              <div className="gift-checkbox">
                <input type="checkbox" id="order-gift" />
                <label htmlFor="order-gift">This order contains a gift</label>
              </div>
              <button className="btn-checkout" onClick={placeOrder}>Proceed to Buy</button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Cart;
