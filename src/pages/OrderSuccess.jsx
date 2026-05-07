import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';

const OrderSuccess = () => {
  return (
    <div className="page-transition">
      <Container className="py-5 mt-5 text-center">
        <div className="bg-white p-5 rounded shadow-sm mx-auto" style={{ maxWidth: '500px' }}>
          <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '4rem' }}></i>
          <h2 className="fw-bold mt-4 mb-3">Order Placed!</h2>
          <p className="text-muted fs-5 mb-4">
            Thank you for your order. We'll deliver it to your doorstep soon. Payment is Cash on Delivery.
          </p>
          <Button as={Link} to="/products" className="fw-bold px-5 py-2"
            style={{ backgroundColor: '#004bb5', border: 'none' }}>
            Continue Shopping
          </Button>
        </div>
      </Container>
    </div>
  );
};

export default OrderSuccess;
