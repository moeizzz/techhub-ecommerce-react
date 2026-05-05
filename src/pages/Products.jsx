import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ProductCard from '../components/ProductCard';

const Products = () => {
    // A larger mock database for the All Products page
    const allProducts = [
        { id: 1, name: "Mechanical RGB Keyboard", price: 129.99, rating: 4.8, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=60" },
        { id: 2, name: "Pro Wireless Mouse", price: 89.99, rating: 4.5, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=500&q=60" },
        { id: 3, name: "Studio Headphones", price: 199.99, rating: 4.9, image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=500&q=60" },
        { id: 4, name: "4K Gaming Monitor", price: 349.99, rating: 4.7, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=60" },
        { id: 5, name: "HD Streaming Webcam", price: 79.99, rating: 4.3, image: "https://images.unsplash.com/photo-1585776269557-ebec9e7555eb?auto=format&fit=crop&w=500&q=60" },
        { id: 6, name: "Large Mouse Pad", price: 24.99, rating: 4.6, image: "https://images.unsplash.com/photo-1616422285623-cb8749f53e6b?auto=format&fit=crop&w=500&q=60" },
        { id: 7, name: "Condenser Microphone", price: 149.99, rating: 4.8, image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=500&q=60" },
        { id: 8, name: "Ergonomic Desk Chair", price: 299.99, rating: 4.4, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=500&q=60" }
    ];

    return (
        <div className="page-transition">
            <Container className="py-5 mt-4">
                <div className="text-center mb-5">
                    <h1 className="fw-bold display-5">All Products</h1>
                    <p className="text-muted fs-5">Browse our complete collection of premium tech accessories.</p>
                </div>

                <Row className="g-4">
                    {allProducts.map((item) => (
                        <Col key={item.id} xs={12} sm={6} lg={3}>
                            <ProductCard product={item} />
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>

    );
};

export default Products;