import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { user } = useAuth();
  const { cartItems, cartTotal, fetchCart } = useCart();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', address: '', city: '', phone: '',
  });

  useEffect(() => {
    if (!user) navigate('/auth');
  }, [user, navigate]);

  const handleChange = (e) => {
    setShipping({ ...shipping, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/orders', { shippingAddress: shipping });
      await fetchCart(); // refresh cart count to 0
      navigate('/order-success');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-transition">
      <Container className="py-5 mt-4">
        <h1 className="fw-bold display-5 mb-5">Checkout</h1>

        {error && <Alert variant="danger">{error}</Alert>}

        <Row>
          {/* LEFT SIDE: Shipping & Payment */}
          <Col lg={8} className="mb-4">
            <Card className="shadow-sm border-0 mb-4">
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-4">
                  <i className="bi bi-geo-alt text-primary me-2"></i> Shipping Details
                </h4>
                <Form onSubmit={handlePlaceOrder}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">First Name</Form.Label>
                        <Form.Control name="firstName" type="text" placeholder="John"
                          value={shipping.firstName} onChange={handleChange} required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Last Name</Form.Label>
                        <Form.Control name="lastName" type="text" placeholder="Doe"
                          value={shipping.lastName} onChange={handleChange} required />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Complete Delivery Address</Form.Label>
                    <Form.Control name="address" type="text" placeholder="House 123, Street 4, Phase 2"
                      value={shipping.address} onChange={handleChange} required />
                  </Form.Group>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">City</Form.Label>
                        <Form.Control name="city" type="text" placeholder="Lahore"
                          value={shipping.city} onChange={handleChange} required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Active Phone Number</Form.Label>
                        <Form.Control name="phone" type="tel" placeholder="+92 300 1234567"
                          value={shipping.phone} onChange={handleChange} required />
                      </Form.Group>
                    </Col>
                  </Row>

                  {/* Payment Method */}
                  <Card className="border-0 mt-2">
                    <Card.Body className="px-0">
                      <h4 className="fw-bold mb-4">
                        <i className="bi bi-wallet2 text-primary me-2"></i> Payment Method
                      </h4>
                      <div className="border border-primary rounded p-3 bg-light">
                        <Form.Check type="radio" id="cod-radio" label="Cash on Delivery (COD)"
                          name="paymentMethod" defaultChecked className="fw-bold fs-5" />
                        <p className="text-muted ms-4 mt-2 mb-0">
                          Pay with cash directly to the courier when your order arrives.
                        </p>
                      </div>
                    </Card.Body>
                  </Card>

                  <Button
                    type="submit" disabled={loading}
                    className="w-100 py-3 fw-bold fs-5 mt-4 d-lg-none"
                    style={{ backgroundColor: '#004bb5', border: 'none' }}
                  >
                    {loading ? <Spinner size="sm" /> : 'Place Order Now'}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          {/* RIGHT SIDE: Order Summary */}
          <Col lg={4}>
            <Card className="shadow-sm border-0 bg-light">
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-4">Your Order</h4>

                {cartItems.map((item) => (
                  <div key={item.product._id} className="d-flex justify-content-between mb-3 align-items-center">
                    <div className="d-flex align-items-center">
                      <img src={item.product.image} alt={item.product.name}
                        className="rounded me-2" style={{ width: '40px' }} />
                      <span className="text-muted">{item.product.name} x{item.quantity}</span>
                    </div>
                    <span className="fw-bold">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}

                <hr className="my-3" />

                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span className="fw-bold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Shipping</span>
                  <span className="text-success fw-bold">Free</span>
                </div>

                <hr className="my-3" />

                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold fs-5">Amount to Pay</span>
                  <span className="fw-bold fs-3 text-primary">${cartTotal.toFixed(2)}</span>
                </div>

                <Button
                  onClick={handlePlaceOrder} disabled={loading}
                  className="w-100 py-3 fw-bold fs-5"
                  style={{ backgroundColor: '#004bb5', border: 'none' }}
                >
                  {loading ? <Spinner size="sm" /> : 'Place Order Now'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Checkout;
