import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import './NavBar.css';

const NavBar = () => {
  return (
    <Navbar expand="lg" className="custom-navbar" data-bs-theme="dark">
      {/* FIX 1: We use 5% padding here to create that wide, spacious gap on the left and right! */}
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

          <div className="d-flex align-items-center gap-3"> {/* Added gap-3 here */}
            <Form className="d-flex align-items-center">
              <InputGroup>
                <Form.Control type="search" placeholder="Search products..." className="search-input" />
                <InputGroup.Text className="search-icon-box">
                  <i className="bi bi-search text-secondary"></i>
                </InputGroup.Text>
              </InputGroup>
            </Form>

            {/* === NEW CART ICON WITH BADGE === */}
            <Link to="/cart" className="text-white position-relative ms-2">
              <i className="bi bi-cart3 fs-4"></i>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                2 {/* This is a fake number of items in the cart! */}
              </span>
            </Link>
          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;