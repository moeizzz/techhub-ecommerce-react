import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import './HeroSlider.css';

// 1. IMPORT YOUR LOCAL IMAGES HERE
import slideOneImg from '../assets/setup-1.jpg';
import slideTwoImg from '../assets/setup-2.jpg';
import slideThreeImg from '../assets/setup-3.jpg';

const HeroSlider = () => {
  // 2. USE THE IMPORTED VARIABLES IN THE ARRAY
  const slides = [
    { 
      id: 1, 
      image: slideOneImg, // No quotes around this! It's the variable from above.
      title: "My Custom Setup.", 
      subtitle: "Designed from the ground up." 
    },
    { 
      id: 2, 
      image: slideTwoImg, 
      title: "Ultimate Performance.", 
      subtitle: "The gear that drives the code." 
    },
    { 
      id: 3, 
      image: slideThreeImg, 
      title: "Clean Aesthetics.", 
      subtitle: "A workspace built for focus." 
    }
  ];

  return (
    <Carousel fade interval={3000} className="cinematic-slider shadow-lg">
      {slides.map((slide) => (
        <Carousel.Item key={slide.id}>
          <img
            className="d-block w-100"
            src={slide.image}
            alt={slide.title}
          />
          <Carousel.Caption>
            <Container className="text-center text-white">
              <h1 className="display-3 fw-bold mb-3">{slide.title}</h1>
              <p className="lead mb-4 fs-4">{slide.subtitle}</p>
              <Button as={Link} to="/products" size="lg" className="fw-bold px-5" style={{ backgroundColor: '#004bb5', border: 'none', color: '#ffffff' }}>
                Shop Now
              </Button>
            </Container>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default HeroSlider;