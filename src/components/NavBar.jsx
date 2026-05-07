import { Link, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Button from 'react-bootstrap/Button';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './NavBar.css';

const NavBar = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar expand="lg" className="custom-navbar" data-bs-theme="dark">
      <Container fluid style={{ paddingLeft: '5%', paddingRight: '5%' }}>

        <Navbar.Brand as={Link} to="/" className="fs-3" style={{ letterSpacing: '-0.5px' }}>
          <span className="logo-tech">Tech</span>
          <span className="logo-hub">Hub</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto align-items-center">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/products">Products</Nav.Link>

            <NavDropdown title="Categories" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to="/categories/keyboards">Keyboards</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/categories/mice">Mice</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/categories/audio">Audio Gear</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/products">Shop All</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/contact">Contact Us</Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-3">
            <Form className="d-flex align-items-center">
              <InputGroup>
                <Form.Control type="search" placeholder="Search products..." className="search-input" />
                <InputGroup.Text className="search-icon-box">
                  <i className="bi bi-search text-secondary"></i>
                </InputGroup.Text>
              </InputGroup>
            </Form>

            {/* Cart icon with real count */}
            <Link to="/cart" className="text-white position-relative ms-2">
              <i className="bi bi-cart3 fs-4"></i>
              {cartCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: '0.65rem' }}
                >
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Auth: show username + logout OR login button */}
            {user ? (
              <NavDropdown
                title={<span className="text-white"><i className="bi bi-person-circle me-1"></i>{user.username}</span>}
                id="user-dropdown"
                align="end"
              >
                <NavDropdown.Item disabled className="text-muted small">{user.email}</NavDropdown.Item>
                {user.role === 'admin' && (
                  <>
                    <NavDropdown.Divider />
                    <NavDropdown.Item as={Link} to="/admin">
                      <i className="bi bi-shield-lock me-2 text-danger"></i>Admin Panel
                    </NavDropdown.Item>
                  </>
                )}
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout} className="text-danger">
                  <i className="bi bi-box-arrow-right me-2"></i>Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <Button
                as={Link} to="/auth" size="sm"
                style={{ backgroundColor: '#FFA300', border: 'none', color: '#000', fontWeight: '600' }}
              >
                Sign In
              </Button>
            )}
          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
