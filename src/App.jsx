import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import NavBar from './components/NavBar';
import Footer from './components/Footer'; 

import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import ProductDetails from './pages/ProductDetails';
import Auth from './pages/Auth';
import Cart from './pages/Cart';         // 1. ADDED THIS IMPORT
import Checkout from './pages/Checkout'; // 2. ADDED THIS IMPORT

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Router>
        <NavBar />
        
        <div className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/cart" element={<Cart />} />           {/* 3. ADDED CART ROUTE */}
            <Route path="/checkout" element={<Checkout />} />   {/* 4. ADDED CHECKOUT ROUTE */}
            <Route path="*" element={<div className="text-center mt-5"><h2>Page Not Found</h2></div>} />
          </Routes>
        </div>

        <Footer />
      </Router>
    </div>
  );
}

export default App;