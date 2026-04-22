import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const items = [
  { name: "Espresso", price: 150, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500" },
  { name: "Latte", price: 220, img: "https://images.unsplash.com/photo-1461023058943-07cb149ab8fa?w=500" },
  { name: "Cappuccino", price: 200, img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500" },
  { name: "Americano", price: 180, img: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=500" }
];

const Coffee = () => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAdd = (item) => {
    addToCart(item);
    showToast(`${item.name} added to cart!`);
  };

  return (
    <section className="menu-page">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >Our Coffees</motion.h2>
      
      <div className="menu-container">
        {items.map((item, idx) => (
          <motion.div 
            key={idx} 
            className="card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => handleAdd(item)}>Add to Cart</button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Coffee;
