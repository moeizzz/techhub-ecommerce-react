// src/pages/Checkout.jsx
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const Checkout = () => {
  return (
    <div className="page-transition">
      <Container className="py-5 mt-4">
        <h1 className="fw-bold display-5 mb-5">Checkout</h1>

        <Row>
          {/* LEFT SIDE: Shipping & Payment Details */}
          <Col lg={8} className="mb-4">
            
            {/* Shipping Form */}
            <Card className="shadow-sm border-0 mb-4">
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-4"><i className="bi bi-geo-alt text-primary me-2"></i> Shipping Details</h4>
                <Form>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">First Name</Form.Label>
                        <Form.Control type="text" placeholder="John" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Last Name</Form.Label>
                        <Form.Control type="text" placeholder="Doe" />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Complete Delivery Address</Form.Label>
                    <Form.Control type="text" placeholder="House 123, Street 4, Phase 2" />
                  </Form.Group>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">City</Form.Label>
                        <Form.Control type="text" placeholder="Lahore" />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label className="fw-semibold">Active Phone Number</Form.Label>
                        <Form.Control type="tel" placeholder="+92 300 1234567" />
                      </Form.Group>
                    </Col>
                  </Row>
                </Form>
              </Card.Body>
            </Card>

            {/* Payment Method (COD Specific) */}
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-4"><i className="bi bi-wallet2 text-primary me-2"></i> Payment Method</h4>
                <div className="border border-primary rounded p-3 bg-light">
                  <Form.Check 
                    type="radio" 
                    id="cod-radio" 
                    label="Cash on Delivery (COD)" 
                    name="paymentMethod" 
                    defaultChecked 
                    className="fw-bold fs-5"
                  />
                  <p className="text-muted ms-4 mt-2 mb-0">
                    Pay with cash directly to the courier when your order arrives. Please keep exact change ready.
                  </p>
                </div>
              </Card.Body>
            </Card>

          </Col>

          {/* RIGHT SIDE: Final Order Review */}
          <Col lg={4}>
            <Card className="shadow-sm border-0 bg-light">
              <Card.Body className="p-4">
                <h4 className="fw-bold mb-4">Your Order</h4>
                
                {/* Mini Item List */}
                <div className="d-flex justify-content-between mb-3 align-items-center">
                  <div className="d-flex align-items-center">
                    <img src="https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=50&q=60" alt="Keyboard" className="rounded me-2" style={{width: '40px'}}/>
                    <span className="text-muted">Mech Keyboard x1</span>
                  </div>
                  <span className="fw-bold">$129.99</span>
                </div>
                <div className="d-flex justify-content-between mb-4 align-items-center">
                  <div className="d-flex align-items-center">
                    <img src="https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=50&q=60" alt="Mouse" className="rounded me-2" style={{width: '40px'}}/>
                    <span className="text-muted">Pro Mouse x1</span>
                  </div>
                  <span className="fw-bold">$89.99</span>
                </div>
                
                <hr className="my-3" />
                
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span className="fw-bold">$219.98</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Shipping</span>
                  <span className="text-success fw-bold">Free</span>
                </div>
                
                <hr className="my-3" />
                
                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold fs-5">Amount to Pay</span>
                  <span className="fw-bold fs-3 text-primary">$219.98</span>
                </div>

                <Button 
                  className="w-100 py-3 fw-bold fs-5" 
                  style={{ backgroundColor: '#004bb5', border: 'none' }}
                >
                  Place Order Now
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