import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { user } = useAuth();
  const { cartItems, cartTotal, loading, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/auth');
  }, [user, navigate]);

  if (loading) return (
    <div className="text-center py-5 mt-5">
      <Spinner animation="border" variant="primary" />
    </div>
  );

  return (
    <div className="page-transition">
      <Container className="py-5 mt-4">
        <h1 className="fw-bold display-5 mb-5">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-cart-x fs-1 text-muted"></i>
            <p className="text-muted fs-5 mt-3">Your cart is empty.</p>
            <Button as={Link} to="/products" style={{ backgroundColor: '#004bb5', border: 'none' }} className="fw-bold">
              Browse Products
            </Button>
          </div>
        ) : (
          <Row>
            {/* LEFT SIDE: List of Items */}
            <Col lg={8} className="mb-4">
              <Card className="shadow-sm border-0">
                <Card.Body className="p-4">
                  {cartItems.map((item, index) => (
                    <div key={item.product._id}>
                      <Row className="align-items-center mb-3">
                        <Col xs={3} md={2}>
                          <img src={item.product.image} alt={item.product.name} className="img-fluid rounded" />
                        </Col>
                        <Col xs={9} md={5}>
                          <h5 className="fw-bold mb-1">{item.product.name}</h5>
                          <p className="text-muted mb-0">${item.product.price} each</p>
                        </Col>
                        <Col xs={6} md={3} className="mt-3 mt-md-0">
                          <div className="d-flex align-items-center border rounded" style={{ width: '120px' }}>
                            <Button
                              variant="light" className="border-0 px-3"
                              onClick={() => updateQuantity(item.product._id, Math.max(1, item.quantity - 1))}
                            >-</Button>
                            <span className="fw-bold mx-auto">{item.quantity}</span>
                            <Button
                              variant="light" className="border-0 px-3"
                              onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                            >+</Button>
                          </div>
                        </Col>
                        <Col xs={6} md={2} className="text-end mt-3 mt-md-0">
                          <h5 className="fw-bold">${(item.product.price * item.quantity).toFixed(2)}</h5>
                          <Button
                            variant="link" className="text-danger text-decoration-none p-0 mt-1"
                            onClick={() => removeFromCart(item.product._id)}
                          >
                            <i className="bi bi-trash3"></i> Remove
                          </Button>
                        </Col>
                      </Row>
                      {index !== cartItems.length - 1 && <hr className="text-muted opacity-25 my-4" />}
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </Col>

            {/* RIGHT SIDE: Order Summary */}
            <Col lg={4}>
              <Card className="shadow-sm border-0 bg-light">
                <Card.Body className="p-4">
                  <h4 className="fw-bold mb-4">Order Summary</h4>

                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">
                      Subtotal ({cartItems.reduce((s, i) => s + i.quantity, 0)} items)
                    </span>
                    <span className="fw-bold">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span className="text-muted">Shipping</span>
                    <span className="text-success fw-bold">Free</span>
                  </div>

                  <hr className="my-4" />

                  <div className="d-flex justify-content-between mb-4">
                    <span className="fw-bold fs-5">Total</span>
                    <span className="fw-bold fs-4 text-primary">${cartTotal.toFixed(2)}</span>
                  </div>

                  <Button
                    as={Link} to="/checkout"
                    className="w-100 py-3 fw-bold fs-5"
                    style={{ backgroundColor: '#FFA300', border: 'none', color: '#000' }}
                  >
                    Proceed to Checkout
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  );
};

export default Cart;
