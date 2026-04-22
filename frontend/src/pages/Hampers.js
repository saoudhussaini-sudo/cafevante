import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const items = [
  { name: "Classic Gift Box", price: 1500, img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500" },
  { name: "Luxury Hamper", price: 3000, img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=500" },
  { name: "Coffee Lover's Kit", price: 2500, img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500" }
];

const Hampers = () => {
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
      >Curated Hampers</motion.h2>
      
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

export default Hampers;
