import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import InputGroup from 'react-bootstrap/InputGroup';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  // Login form state
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  // Register form state
  const [registerData, setRegisterData] = useState({
    fullName: '', username: '', email: '', password: '',
    phone: '', address: '', city: '', postalCode: '',
  });

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(loginData.email, loginData.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        ...registerData,
        phone: '+92' + registerData.phone,
      };
      await register(payload);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5 d-flex justify-content-center mt-5">
      <div className="bg-white p-5 rounded shadow-sm" style={{ width: '100%', maxWidth: isLogin ? '500px' : '700px' }}>

        <h2 className="text-center fw-bold mb-4">
          {isLogin ? 'Sign In to Continue' : 'Create an Account'}
        </h2>

        <p className="text-center text-muted mb-4">
          {isLogin
            ? 'Please log in to add items to your cart and checkout safely.'
            : 'Join TechHub to get the best deals on premium gear.'}
        </p>

        {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}

        {isLogin ? (
          <Form onSubmit={handleLoginSubmit}>
            <Form.Group className="mb-3" controlId="loginEmail">
              <Form.Label className="fw-semibold">Email address</Form.Label>
              <Form.Control
                type="email" size="lg" placeholder="Enter email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="loginPassword">
              <Form.Label className="fw-semibold">Password</Form.Label>
              <Form.Control
                type="password" size="lg" placeholder="Password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
              />
            </Form.Group>

            <Button
              variant="primary" type="submit" disabled={loading}
              className="w-100 fw-bold py-2 fs-5"
              style={{ backgroundColor: '#004bb5', border: 'none' }}
            >
              {loading ? <Spinner size="sm" /> : 'Sign In'}
            </Button>
          </Form>
        ) : (
          <Form onSubmit={handleRegisterSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter Full Name"
                    value={registerData.fullName}
                    onChange={(e) => setRegisterData({ ...registerData, fullName: e.target.value })}
                    required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Username</Form.Label>
                  <Form.Control type="text" placeholder="Enter Username"
                    value={registerData.username}
                    onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                    required />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Phone Number</Form.Label>
                  <InputGroup>
                    <InputGroup.Text className="bg-light fw-bold text-secondary">+92</InputGroup.Text>
                    <Form.Control type="tel" placeholder="300 1234567" maxLength="10"
                      value={registerData.phone}
                      onChange={(e) => setRegisterData({ ...registerData, phone: e.target.value })}
                      required />
                  </InputGroup>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Street Address</Form.Label>
                  <Form.Control type="text" placeholder="Address"
                    value={registerData.address}
                    onChange={(e) => setRegisterData({ ...registerData, address: e.target.value })}
                    required />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">City</Form.Label>
                  <Form.Control type="text" placeholder="City Name"
                    value={registerData.city}
                    onChange={(e) => setRegisterData({ ...registerData, city: e.target.value })}
                    required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-semibold">Postal Code</Form.Label>
                  <Form.Control type="text" placeholder="Enter Postal Code"
                    value={registerData.postalCode}
                    onChange={(e) => setRegisterData({ ...registerData, postalCode: e.target.value })}
                    required />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                required />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="fw-semibold">Password</Form.Label>
              <Form.Control type="password" placeholder="Password"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                required />
            </Form.Group>

            <Button
              variant="primary" type="submit" disabled={loading}
              className="w-100 fw-bold py-2"
              style={{ backgroundColor: '#004bb5', border: 'none' }}
            >
              {loading ? <Spinner size="sm" /> : 'Create Account'}
            </Button>
          </Form>
        )}

        <div className="text-center mt-4">
          <span className="text-muted">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
          </span>
          <span
            className="text-primary fw-semibold"
            style={{ cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => { setIsLogin(!isLogin); setError(''); }}
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </span>
        </div>

      </div>
    </Container>
  );
};

export default Auth;
