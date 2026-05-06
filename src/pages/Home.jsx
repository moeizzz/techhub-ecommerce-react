// src/pages/Home.jsx
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import ProductCard from '../components/ProductCard';
import HeroSlider from '../components/HeroSlider'; // 1. IMPORT THE SLIDER

import heroBg from '../assets/hero-bg.jpg';
import './Home.css';

const Home = () => {
  // ==========================================
  // 🎛️ MASTER DESIGN TOGGLE
  // Change this to 'false' to switch back to the static image!
  // ==========================================
  const USE_SLIDER = false; 

  const mockProducts = [
    // ... (Keep your existing mockProducts array here) ...
    { id: 1, name: "Mechanical RGB Keyboard", price: 129.99, rating: 4.8, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=60" },
    { id: 2, name: "Pro Wireless Mouse", price: 89.99, rating: 4.5, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=60" },
    { id: 3, name: "Studio Headphones", price: 199.99, rating: 4.9, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=60" },
    { id: 4, name: "4K Gaming Monitor", price: 349.99, rating: 4.7, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=60" }
  ];

  return (
    <div className="page-transition">
      
      {/* 2. THE CONDITIONAL RENDER */}
      {/* If USE_SLIDER is true, show the slider. Otherwise, show the static hero. */}
      {USE_SLIDER ? (
        <HeroSlider />
      ) : (
        <div className="hero-section" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${heroBg})` }}>
          <Container className="text-center text-white">
            <h1 className="display-3 fw-bold mb-3">Upgrade Your Setup.</h1>
            <p className="lead mb-4 fs-4">Premium accessories for your mobile and desktop lifestyle.</p>
            <Button size="lg" className="hero-btn fw-bold px-5">Shop Now</Button>
          </Container>
        </div>
      )}

      {/* Best Selling Products Section Stays the Same */}
      <Container className="py-5 mt-4">
        <h2 className="text-center fw-bold mb-5">Best Selling Products</h2>
        <Row className="g-4">
          {mockProducts.map((item) => (
            <Col key={item.id} xs={12} sm={6} lg={3}>
              <ProductCard product={item} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Home;