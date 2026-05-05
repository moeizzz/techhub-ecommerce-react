// src/pages/Cart.jsx
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

const Cart = () => {
  // Mock cart data for the frontend design
  const cartItems = [
    { id: 1, name: "Mechanical RGB Keyboard", price: 129.99, qty: 1, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=200&q=60" },
    { id: 2, name: "Pro Wireless Mouse", price: 89.99, qty: 1, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=200&q=60" }
  ];

  return (
    <div className="page-transition">
      <Container className="py-5 mt-4">
        <h1 className="fw-bold display-5 mb-5">Shopping Cart</h1>

        <Row>
          {/* LEFT SIDE: List of Items */}
          <Col lg={8} className="mb-4">
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4">
                {cartItems.map((item, index) => (
                  <div key={item.id}>
                    <Row className="align-items-center mb-3">
                      <Col xs={3} md={2}>
                        <img src={item.image} alt={item.name} className="img-fluid rounded" />
                      </Col>
                      <Col xs={9} md={5}>
                        <h5 className="fw-bold mb-1">{item.name}</h5>
                        <p className="text-muted mb-0">In Stock</p>
                      </Col>
                      <Col xs={6} md={3} className="mt-3 mt-md-0">
                        {/* Quantity Controls */}
                        <div className="d-flex align-items-center border rounded" style={{ width: '120px' }}>
                          <Button variant="light" className="border-0 px-3">-</Button>
                          <span className="fw-bold mx-auto">{item.qty}</span>
                          <Button variant="light" className="border-0 px-3">+</Button>
                        </div>
                      </Col>
                      <Col xs={6} md={2} className="text-end mt-3 mt-md-0">
                        <h5 className="fw-bold">${item.price}</h5>
                        <Button variant="link" className="text-danger text-decoration-none p-0 mt-1">
                          <i className="bi bi-trash3"></i> Remove
                        </Button>
                      </Col>
                    </Row>
                    {/* Don't show the line under the last item */}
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
                  <span className="text-muted">Subtotal (2 items)</span>
                  <span className="fw-bold">$219.98</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Shipping</span>
                  <span className="text-success fw-bold">Free</span>
                </div>
                
                <hr className="my-4" />
                
                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold fs-5">Total</span>
                  <span className="fw-bold fs-4 text-primary">$219.98</span>
                </div>

                <Button 
                  as={Link} 
                  to="/checkout" 
                  className="w-100 py-3 fw-bold fs-5" 
                  style={{ backgroundColor: '#FFA300', border: 'none', color: '#000' }}
                >
                  Proceed to Checkout
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Cart;