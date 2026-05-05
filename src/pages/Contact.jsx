import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

const Contact = () => {
    return (
        <div className="page-transition">
            <Container className="py-5 mt-4">
                <div className="text-center mb-5">
                    <h1 className="fw-bold display-5">Contact Us</h1>
                    <p className="text-muted fs-5">Have a question? We're here to help.</p>
                </div>

                <Row className="justify-content-center">
                    {/* LEFT SIDE: Contact Information */}
                    <Col md={4} className="mb-4 mb-md-0">
                        <div className="bg-white p-4 rounded shadow-sm h-100">
                            <h3 className="fw-bold mb-4">Get in Touch</h3>

                            <div className="d-flex align-items-start mb-3">
                                <i className="bi bi-geo-alt fs-4 text-primary me-3"></i>
                                <div>
                                    <h5 className="fw-semibold mb-1">Headquarters</h5>
                                    <p className="text-muted mb-0">123 Tech Avenue<br />Lahore, Punjab 54000</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-start mb-3">
                                <i className="bi bi-envelope fs-4 text-primary me-3"></i>
                                <div>
                                    <h5 className="fw-semibold mb-1">Email Us</h5>
                                    <p className="text-muted mb-0">support@techhub.com</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-start">
                                <i className="bi bi-telephone fs-4 text-primary me-3"></i>
                                <div>
                                    <h5 className="fw-semibold mb-1">Call Us</h5>
                                    <p className="text-muted mb-0">+92 300 1234567</p>
                                </div>
                            </div>
                        </div>
                    </Col>

                    {/* RIGHT SIDE: The Form */}
                    <Col md={6}>
                        <div className="bg-white p-4 rounded shadow-sm">
                            <h3 className="fw-bold mb-4">Send a Message</h3>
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
                                    <Form.Label className="fw-semibold">Email Address</Form.Label>
                                    <Form.Control type="email" placeholder="name@example.com" />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label className="fw-semibold">Message</Form.Label>
                                    <Form.Control as="textarea" rows={4} placeholder="How can we help you?" />
                                </Form.Group>

                                <Button variant="primary" type="submit" className="w-100 fw-bold py-2" style={{ backgroundColor: '#004bb5', border: 'none' }}>
                                    Send Message
                                </Button>
                            </Form>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>

    );
};

export default Contact;