// src/components/ProductCard.jsx
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="page-transition">
            <Card className="tech-card h-100 shadow-sm">
                <Card.Img variant="top" src={product.image} className="tech-card-img" />
                <Card.Body className="d-flex flex-column">
                    <Card.Title className="fs-5 fw-bold">{product.name}</Card.Title>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <Card.Text className="text-muted fw-bold fs-5 mb-0">${product.price}</Card.Text>
                        <span className="text-warning"><i className="bi bi-star-fill"></i> {product.rating}</span>
                    </div>

                    {/* The Link sends the user to the Product Description Page */}
                    <div className="mt-auto">
                        <Button as={Link} to={`/product/${product._id}`} variant="outline-primary" className="w-100 fw-semibold">
                            View Details
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </div>

    );
};

export default ProductCard;