import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { showToast } = useToast();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (data.message.includes("Login successful")) {
        login({ email }); // Save user session
        showToast("Login successful!");
        setTimeout(() => navigate('/'), 1500);
      } else {
        showToast(data.message || "Invalid credentials");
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
        <h2>Sign in</h2>
        <p className="auth-sub">to continue to Café Vanté</p>

        <form onSubmit={handleLogin}>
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
          <button type="submit">Login</button>
        </form>

        <p className="auth-link">
          Don’t have an account? <Link to="/signup">Create account</Link>
        </p>
      </motion.div>
    </section>
  );
};

export default Login;
