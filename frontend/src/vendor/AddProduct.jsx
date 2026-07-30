import { useNavigate } from "react-router-dom";
import { Card } from "react-bootstrap";
import { useState } from "react";
import { toast } from "react-toastify";

import ProductForm from "../components/ProductForm";
import { createProduct } from "../api/productApi";

function AddProduct() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      await createProduct(formData);
      toast.success("Product created.");
      navigate("/vendor/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create product.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-4">Add Product</h3>
      <Card className="p-4 shadow-sm border-0">
        <ProductForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Create Product" />
      </Card>
    </div>
  );
}

export default AddProduct;
