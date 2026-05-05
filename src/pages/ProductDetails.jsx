// src/pages/ProductDetails.jsx
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import './ProductDetails.css'; // You can leave this CSS file empty for now!

const ProductDetails = () => {
    // 'useNavigate' allows us to trigger a page change when a button is clicked
    const navigate = useNavigate();

    const handleAddToCart = () => {
        // Force the user to sign in before adding to cart!
        navigate('/auth');
    };

    return (
        <div className="page-transition">
            <Container className="py-5 mt-5">
                <Row className="align-items-center bg-white p-5 rounded shadow-sm">

                    {/* LEFT SIDE: Image */}
                    <Col md={6} className="text-center mb-4 mb-md-0">
                        <img
                            src="https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80"
                            alt="Mechanical Keyboard"
                            className="img-fluid rounded"
                        />
                    </Col>

                    {/* RIGHT SIDE: Details */}
                    <Col md={6}>
                        <h2 className="fw-bold display-5 mb-2">Mechanical RGB Keyboard</h2>
                        <div className="mb-3">
                            <span className="text-warning fs-5"><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-half"></i></span>
                            <span className="ms-2 text-muted">(128 Reviews)</span>
                        </div>
                        <h3 className="text-primary fw-bold mb-4">$129.99</h3>
                        <p className="text-muted fs-5 mb-4">
                            Experience the ultimate typing and gaming performance with our premium mechanical switches. Features customizable RGB lighting, an aluminum frame, and a detachable USB-C cable.
                        </p>

                        <Button
                            onClick={handleAddToCart}
                            size="lg"
                            className="w-100 fw-bold py-3"
                            style={{ backgroundColor: '#FFA300', border: 'none', color: '#000' }}
                        >
                            <i className="bi bi-cart-plus me-2"></i> Add to Cart
                        </Button>
                    </Col>

                </Row>
            </Container>
        </div>

    );
};

export default ProductDetails;