import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import ProductCard from '../components/ProductCard';
import api from '../api/api';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data);
      } catch {
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="page-transition">
      <Container className="py-5 mt-4">
        <div className="text-center mb-5">
          <h1 className="fw-bold display-5">All Products</h1>
          <p className="text-muted fs-5">Browse our complete collection of premium tech accessories.</p>
        </div>

        {loading && (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
          </div>
        )}

        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && products.length === 0 && (
          <div className="text-center py-5">
            <p className="text-muted fs-5">No products found.</p>
          </div>
        )}

        <Row className="g-4">
          {products.map((item) => (
            <Col key={item._id} xs={12} sm={6} lg={3}>
              <ProductCard product={item} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Products;
