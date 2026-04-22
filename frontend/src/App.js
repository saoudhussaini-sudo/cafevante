import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ContactUs from './components/ContactUs';

import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Coffee from './pages/Coffee';
import Cookies from './pages/Cookies';
import Hampers from './pages/Hampers';
import Cart from './pages/Cart';

const Layout = ({ children, showFooterAndContact = true }) => {
  return (
    <>
      <Navbar />
      {children}
      {showFooterAndContact && (
        <>
          <ContactUs />
          <Footer />
        </>
      )}
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ToastProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Layout><Home /></Layout>} />
              <Route path="/coffee" element={<Layout><Coffee /></Layout>} />
              <Route path="/cookies" element={<Layout><Cookies /></Layout>} />
              <Route path="/hampers" element={<Layout><Hampers /></Layout>} />
              <Route path="/cart" element={<Layout><Cart /></Layout>} />
              
              {/* Auth routes generally don't need the footer and contact us */}
              <Route path="/login" element={<Layout showFooterAndContact={false}><Login /></Layout>} />
              <Route path="/signup" element={<Layout showFooterAndContact={false}><Signup /></Layout>} />
            </Routes>
          </Router>
        </ToastProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
