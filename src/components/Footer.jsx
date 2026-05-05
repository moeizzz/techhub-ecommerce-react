// src/components/Footer.jsx
import { useLocation, Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Button from 'react-bootstrap/Button';
import './Footer.css';

const Footer = () => {
  // 1. Initialize the radar to check the current URL
  const location = useLocation();

  // 2. The Logic: If the URL is exactly '/auth', return nothing (hide the footer)
  if (location.pathname === '/auth') {
    return null;
  }

  // 3. Otherwise, render the massive footer!
  return (
    <footer className="custom-footer mt-5">
      <Container fluid="lg" className="px-4">
        
        {/* === TOP SECTION: NEWSLETTER === */}
        <Row className="align-items-center footer-newsletter">
          <Col md={6}>
            <h3 className="fw-normal mb-3 mb-md-0">Sign up to Newsletter & Follow us</h3>
          </Col>
          <Col md={6}>
            <InputGroup>
              <Form.Control
                type="email"
                placeholder="Enter email for weekly newsletter."
                className="rounded-0 border-0 py-2"
              />
              <Button variant="light" className="rounded-0 fw-bold px-4 text-dark">
                SIGN UP
              </Button>
            </InputGroup>
          </Col>
        </Row>

        {/* === BOTTOM SECTION: 4 COLUMNS === */}
        <Row>
          {/* Column 1: Brand & Contact */}
          <Col lg={3} md={6} className="mb-4">
            <h2 className="fs-2 mb-3" style={{ letterSpacing: '-0.5px' }}>
              <span className="text-white fw-normal">Tech</span>
              <span className="fw-bolder" style={{ color: '#FFA300' }}>Hub</span>
            </h2>
            <p className="opacity-75 mb-4 pe-3">
              Premium accessories for your mobile and desktop lifestyle. Upgrade your setup with the best gear.
            </p>
            <p className="mb-1 opacity-75">123 Tech Avenue / Lahore</p>
            <p className="mb-1 opacity-75">Punjab 54000</p>
            <p className="opacity-75">Email: support@techhub.com</p>
          </Col>

          {/* Column 2: TechHub Info */}
          <Col lg={3} md={6} className="mb-4">
            <h5 className="footer-heading">TECHHUB INFO</h5>
            <Link to="/about" className="footer-link">Company Information</Link>
            <Link to="/terms" className="footer-link">Conditions of Sales</Link>
            <Link to="/privacy" className="footer-link">Privacy policy</Link>
            <Link to="/returns" className="footer-link">Returns and refunds</Link>
            <Link to="/contact" className="footer-link">Dispute Resolution</Link>
          </Col>

          {/* Column 3: Useful Links */}
          <Col lg={3} md={6} className="mb-4">
            <h5 className="footer-heading">USEFUL LINKS</h5>
            <Link to="/shipping" className="footer-link">Fast Shipping</Link>
            <Link to="/payment" className="footer-link">Secure Payment</Link>
            <Link to="/returns" className="footer-link">30 Days Return Policy</Link>
            <Link to="/business" className="footer-link">Business Development</Link>
            <Link to="/terms" className="footer-link">Terms of Use</Link>
          </Col>

          {/* Column 4: Socials & Payment */}
          <Col lg={3} md={6} className="mb-4">
            <h5 className="footer-heading">OUR SOCIAL NETWORKS</h5>
            <div className="social-icons mb-5">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-twitter-x"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-pinterest"></i>
              <i className="bi bi-youtube"></i>
            </div>

            <h5 className="footer-heading border-top-0 pt-0">PAYMENT METHODS</h5>
            <div className="d-flex align-items-center gap-2 flex-wrap">
              {/* Fake payment badges to look like the image */}
              <span className="bg-white text-primary px-2 py-1 rounded fw-bold" style={{ fontSize: '0.75rem' }}>VISA</span>
              <span className="bg-white text-danger px-2 py-1 rounded fw-bold" style={{ fontSize: '0.75rem' }}>MasterCard</span>
              <span className="bg-white text-info px-2 py-1 rounded fw-bold" style={{ fontSize: '0.75rem' }}>PayPal</span>
              <span className="bg-white text-dark px-2 py-1 rounded fw-bold" style={{ fontSize: '0.75rem' }}>Amazon</span>
            </div>
          </Col>
        </Row>
        
      </Container>
    </footer>
  );
};

export default Footer;