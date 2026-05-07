import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import Modal from 'react-bootstrap/Modal';
import Badge from 'react-bootstrap/Badge';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

const EMPTY_FORM = {
  name: '', price: '', image: '', description: '',
  category: '', countInStock: '', rating: '',
};

const Admin = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);

  const [deleteModal, setDeleteModal] = useState({ show: false, product: null });

  // Guard: redirect non-admins
  useEffect(() => {
    if (!user) { navigate('/auth'); return; }
    if (user.role !== 'admin') { navigate('/'); }
  }, [user, navigate]);

  const fetchProducts = async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data);
    } catch {
      setError('Failed to load products.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        countInStock: parseInt(form.countInStock) || 0,
        rating: parseFloat(form.rating) || 0,
      };

      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
        setSuccess('Product updated successfully.');
      } else {
        await api.post('/products', payload);
        setSuccess('Product added successfully.');
      }

      setForm(EMPTY_FORM);
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name || '',
      price: product.price || '',
      image: product.image || '',
      description: product.description || '',
      category: product.category || '',
      countInStock: product.countInStock || '',
      rating: product.rating || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(''); setSuccess('');
  };

  const handleDeleteConfirm = async () => {
    try {
      await api.delete(`/products/${deleteModal.product._id}`);
      setSuccess(`"${deleteModal.product.name}" deleted.`);
      setDeleteModal({ show: false, product: null });
      fetchProducts();
    } catch {
      setError('Failed to delete product.');
      setDeleteModal({ show: false, product: null });
    }
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="page-transition">
      <Container className="py-5 mt-4">
        <div className="d-flex align-items-center mb-5">
          <h1 className="fw-bold display-5 mb-0">Admin Panel</h1>
          <Badge bg="danger" className="ms-3 fs-6">Admin</Badge>
        </div>

        {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}
        {success && <Alert variant="success" dismissible onClose={() => setSuccess('')}>{success}</Alert>}

        {/* Product Form */}
        <Card className="shadow-sm border-0 mb-5">
          <Card.Body className="p-4">
            <h4 className="fw-bold mb-4">
              {editingId ? '✏️ Edit Product' : '➕ Add New Product'}
            </h4>
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Product Name *</Form.Label>
                    <Form.Control name="name" type="text" placeholder="e.g. Mechanical RGB Keyboard"
                      value={form.name} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Price ($) *</Form.Label>
                    <Form.Control name="price" type="number" step="0.01" min="0" placeholder="129.99"
                      value={form.price} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col md={3}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Stock Qty</Form.Label>
                    <Form.Control name="countInStock" type="number" min="0" placeholder="50"
                      value={form.countInStock} onChange={handleChange} />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Image URL *</Form.Label>
                <Form.Control name="image" type="url" placeholder="https://..."
                  value={form.image} onChange={handleChange} required />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Category</Form.Label>
                    <Form.Control name="category" type="text" placeholder="e.g. Keyboards"
                      value={form.category} onChange={handleChange} />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label className="fw-semibold">Rating (0–5)</Form.Label>
                    <Form.Control name="rating" type="number" step="0.1" min="0" max="5" placeholder="4.5"
                      value={form.rating} onChange={handleChange} />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Description</Form.Label>
                <Form.Control name="description" as="textarea" rows={3}
                  placeholder="Product description..."
                  value={form.description} onChange={handleChange} />
              </Form.Group>

              <div className="d-flex gap-2">
                <Button type="submit" disabled={saving}
                  style={{ backgroundColor: '#004bb5', border: 'none' }} className="fw-bold px-4">
                  {saving ? <Spinner size="sm" /> : editingId ? 'Update Product' : 'Add Product'}
                </Button>
                {editingId && (
                  <Button variant="outline-secondary" onClick={handleCancelEdit} className="fw-bold px-4">
                    Cancel
                  </Button>
                )}
              </div>
            </Form>
          </Card.Body>
        </Card>

        {/* Products Table */}
        <Card className="shadow-sm border-0">
          <Card.Body className="p-4">
            <h4 className="fw-bold mb-4">All Products ({products.length})</h4>

            {loading ? (
              <div className="text-center py-4"><Spinner animation="border" variant="primary" /></div>
            ) : products.length === 0 ? (
              <p className="text-muted">No products yet. Add one above.</p>
            ) : (
              <div className="table-responsive">
                <Table hover className="align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>Image</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Rating</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <img src={p.image} alt={p.name}
                            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                            className="rounded" />
                        </td>
                        <td className="fw-semibold">{p.name}</td>
                        <td><Badge bg="secondary">{p.category || '—'}</Badge></td>
                        <td className="text-primary fw-bold">${p.price}</td>
                        <td>
                          <Badge bg={p.countInStock > 0 ? 'success' : 'danger'}>
                            {p.countInStock}
                          </Badge>
                        </td>
                        <td>⭐ {p.rating}</td>
                        <td>
                          <Button size="sm" variant="outline-primary" className="me-2"
                            onClick={() => handleEdit(p)}>
                            <i className="bi bi-pencil"></i> Edit
                          </Button>
                          <Button size="sm" variant="outline-danger"
                            onClick={() => setDeleteModal({ show: true, product: p })}>
                            <i className="bi bi-trash3"></i> Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            )}
          </Card.Body>
        </Card>
      </Container>

      {/* Delete Confirmation Modal */}
      <Modal show={deleteModal.show} onHide={() => setDeleteModal({ show: false, product: null })} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{deleteModal.product?.name}</strong>? This cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setDeleteModal({ show: false, product: null })}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Admin;
