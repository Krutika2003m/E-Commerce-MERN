import { useEffect, useState } from "react";
import { Form, Button, Row, Col, Alert } from "react-bootstrap";
import { toast } from "react-toastify";

import { getAllBrands } from "../api/brandApi";
import { getAllCategories } from "../api/categoryApi";

// Shared create/edit form for products — used by both Admin and Vendor.
function ProductForm({ initialData, onSubmit, submitting, submitLabel = "Save Product" }) {
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    brandId: initialData?.brandId?._id || initialData?.brandId || "",
    categoryId: initialData?.categoryId?._id || initialData?.categoryId || "",
    price: initialData?.price || "",
    discount: initialData?.discount || 0,
    quantity: initialData?.quantity || "",
    isFeatured: initialData?.isFeatured || false,
  });
  const [mainImage, setMainImage] = useState(null);
  const [productImages, setProductImages] = useState([]);

  useEffect(() => {
    Promise.all([getAllBrands(), getAllCategories()]).then(([b, c]) => {
      setBrands((b.data || []).filter((x) => x.isActive));
      setCategories((c.data || []).filter((x) => x.isActive));
    });
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.description || !form.brandId || !form.categoryId || !form.price || form.quantity === "") {
      setError("Please fill in all required fields.");
      return;
    }
    if (!initialData && !mainImage) {
      setError("A main product image is required.");
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (mainImage) formData.append("mainImage", mainImage);
    productImages.forEach((f) => formData.append("productImages", f));

    onSubmit(formData);
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-3">
        <Col md={6}>
          <Form.Label>Product Name</Form.Label>
          <Form.Control name="name" value={form.name} onChange={handleChange} required />
        </Col>
        <Col md={6}>
          <Form.Label>Price (₹)</Form.Label>
          <Form.Control
            type="number"
            min="0"
            name="price"
            value={form.price}
            onChange={handleChange}
            required
          />
        </Col>
        <Col xs={12}>
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </Col>
        <Col md={6}>
          <Form.Label>Category</Form.Label>
          <Form.Select name="categoryId" value={form.categoryId} onChange={handleChange} required>
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.categoryName}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col md={6}>
          <Form.Label>Brand</Form.Label>
          <Form.Select name="brandId" value={form.brandId} onChange={handleChange} required>
            <option value="">Select Brand</option>
            {brands.map((b) => (
              <option key={b._id} value={b._id}>
                {b.brandName}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col md={4}>
          <Form.Label>Discount (%)</Form.Label>
          <Form.Control
            type="number"
            min="0"
            max="100"
            name="discount"
            value={form.discount}
            onChange={handleChange}
          />
        </Col>
        <Col md={4}>
          <Form.Label>Quantity in Stock</Form.Label>
          <Form.Control
            type="number"
            min="0"
            name="quantity"
            value={form.quantity}
            onChange={handleChange}
            required
          />
        </Col>
        <Col md={4} className="d-flex align-items-end">
          <Form.Check
            type="checkbox"
            label="Featured Product"
            name="isFeatured"
            checked={form.isFeatured}
            onChange={handleChange}
          />
        </Col>
        <Col md={6}>
          <Form.Label>Main Image {initialData && "(leave blank to keep current)"}</Form.Label>
          <Form.Control type="file" accept="image/*" onChange={(e) => setMainImage(e.target.files[0])} />
        </Col>
        <Col md={6}>
          <Form.Label>Additional Images (up to 5)</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => setProductImages(Array.from(e.target.files).slice(0, 5))}
          />
        </Col>
      </Row>

      <Button type="submit" className="mt-4" disabled={submitting}>
        {submitting ? "Saving..." : submitLabel}
      </Button>
    </Form>
  );
}

export default ProductForm;
