import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import Toast from 'react-bootstrap/Toast';
import ToastContainer from 'react-bootstrap/ToastContainer';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    try {
      setAdding(true);
      await addToCart(product._id, 1);
      setShowToast(true);
    } catch {
      setError('Failed to add to cart. Please try again.');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return (
    <div className="text-center py-5 mt-5">
      <Spinner animation="border" variant="primary" />
    </div>
  );

  if (error) return (
    <Container className="py-5 mt-5">
      <Alert variant="danger">{error}</Alert>
    </Container>
  );

  return (
    <div className="page-transition">
      <ToastContainer position="top-end" className="p-3" style={{ zIndex: 9999 }}>
        <Toast show={showToast} onClose={() => setShowToast(false)} delay={3000} autohide bg="success">
          <Toast.Body className="text-white fw-semibold">
            <i className="bi bi-check-circle me-2"></i> Added to cart!
          </Toast.Body>
        </Toast>
      </ToastContainer>

      <Container className="py-5 mt-5">
        <Row className="align-items-center bg-white p-5 rounded shadow-sm">

          {/* LEFT SIDE: Image */}
          <Col md={6} className="text-center mb-4 mb-md-0">
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded"
            />
          </Col>

          {/* RIGHT SIDE: Details */}
          <Col md={6}>
            <h2 className="fw-bold display-5 mb-2">{product.name}</h2>
            <div className="mb-3">
              <span className="text-warning fs-5">
                <i className="bi bi-star-fill"></i>
              </span>
              <span className="ms-2 text-muted fw-semibold">{product.rating} / 5</span>
            </div>
            <h3 className="text-primary fw-bold mb-4">${product.price}</h3>
            {product.description && (
              <p className="text-muted fs-5 mb-4">{product.description}</p>
            )}
            {product.category && (
              <p className="text-muted mb-4">
                <span className="fw-semibold">Category:</span> {product.category}
              </p>
            )}
            <p className="mb-4">
              <span className={`fw-semibold ${product.countInStock > 0 ? 'text-success' : 'text-danger'}`}>
                {product.countInStock > 0 ? `In Stock (${product.countInStock} available)` : 'Out of Stock'}
              </span>
            </p>

            <Button
              onClick={handleAddToCart}
              disabled={adding || product.countInStock === 0}
              size="lg"
              className="w-100 fw-bold py-3"
              style={{ backgroundColor: '#FFA300', border: 'none', color: '#000' }}
            >
              {adding
                ? <Spinner size="sm" />
                : <><i className="bi bi-cart-plus me-2"></i> Add to Cart</>
              }
            </Button>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default ProductDetails;
