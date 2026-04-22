import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      
      if (data.message.includes("registered successfully")) {
        showToast("Account created! Please login.");
        setTimeout(() => navigate('/login'), 1500);
      } else {
        showToast(data.message);
      }
    } catch (err) {
      console.error(err);
      showToast("Server error");
    }
  };

  return (
    <section className="auth">
      <Link to="/" style={{ position: 'absolute', top: 30, left: 40, color: 'white', textDecoration: 'none', fontWeight: 500, zIndex: 10, fontSize: 16, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
        ← Back to Home
      </Link>
      <motion.div 
        className="auth-box"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2>Create account</h2>
        <p className="auth-sub">join the Café Vanté experience</p>

        <form onSubmit={handleSignup}>
          <input 
            type="text" 
            placeholder="Full Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
          />
          <button type="submit">Sign Up</button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </motion.div>
    </section>
  );
};

export default Signup;
