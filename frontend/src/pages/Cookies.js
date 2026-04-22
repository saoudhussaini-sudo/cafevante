import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const items = [
  { name: "Choco Chip Cookie", price: 100, img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500" },
  { name: "Oatmeal Raisin", price: 120, img: "https://cdn.shopify.com/s/files/1/0645/6465/files/Protein-Oatmeal-1.jpg?v=1599851852" },
  { name: "Double Chocolate", price: 140, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
  { name: "Macadamia Nut", price: 160, img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500" }
];

const Cookies = () => {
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
      >Our Cookies</motion.h2>
      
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

export default Cookies;
