import { useState } from 'react'; 
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import InputGroup from 'react-bootstrap/InputGroup'; // 1. Added this import!
import './Auth.css'; 

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <Container className="py-5 d-flex justify-content-center mt-5">
      <div className="bg-white p-5 rounded shadow-sm" style={{ width: '100%', maxWidth: isLogin ? '500px' : '700px' }}>
        
        <h2 className="text-center fw-bold mb-4">
          {isLogin ? "Sign In to Continue" : "Create an Account"}
        </h2>
        
        <p className="text-center text-muted mb-4">
          {isLogin 
            ? "Please log in to add items to your cart and checkout safely." 
            : "Join TechHub to get the best deals on premium gear."}
        </p>
        
        <Form>
          {!isLogin && (
            <>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="formName">
                    <Form.Label className="fw-semibold">Full Name</Form.Label>
                    <Form.Control type="text" placeholder="Enter Full Name" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="formUsername">
                    <Form.Label className="fw-semibold">Username</Form.Label>
                    <Form.Control type="text" placeholder="Enter Username" />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="formPhone">
                    <Form.Label className="fw-semibold">Phone Number</Form.Label>
                    {/* 2. Changed to an InputGroup to lock in the +92 */}
                    <InputGroup>
                      <InputGroup.Text className="bg-light fw-bold text-secondary">+92</InputGroup.Text>
                      <Form.Control 
                        type="tel" 
                        placeholder="300 1234567" 
                        maxLength="10" /* Prevents typing too many numbers */
                      />
                    </InputGroup>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="formAddress">
                    <Form.Label className="fw-semibold">Street Address</Form.Label>
                    <Form.Control type="text" placeholder="Address" />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="formCity">
                    <Form.Label className="fw-semibold">City</Form.Label>
                    <Form.Control type="text" placeholder="City Name" />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3" controlId="formPostal">
                    <Form.Label className="fw-semibold">Postal Code</Form.Label>
                    <Form.Control type="text" placeholder="Enter Postal Code" />
                  </Form.Group>
                </Col>
              </Row>
            </>
          )}

          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label className="fw-semibold">Email address</Form.Label>
            <Form.Control type="email" placeholder="Enter email" size={isLogin ? "lg" : ""} />
          </Form.Group>

          <Form.Group className="mb-4" controlId="formBasicPassword">
            <Form.Label className="fw-semibold">Password</Form.Label>
            <Form.Control type="password" placeholder="Password" size={isLogin ? "lg" : ""} />
          </Form.Group>

          <Button 
            variant="primary" 
            type="submit" 
            className={`w-100 fw-bold py-2 ${isLogin ? "fs-5" : ""}`} 
            style={{ backgroundColor: '#004bb5', border: 'none' }}
          >
            {isLogin ? "Sign In" : "Create Account"}
          </Button>
        </Form>
        
        <div className="text-center mt-4">
          <span className="text-muted">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </span>
          <span 
            className="text-primary fw-semibold" 
            style={{ cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </span>
        </div>

      </div>
    </Container>
  );
};

export default Auth;