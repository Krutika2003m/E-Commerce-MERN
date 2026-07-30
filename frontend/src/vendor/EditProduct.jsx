import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card } from "react-bootstrap";
import { toast } from "react-toastify";

import ProductForm from "../components/ProductForm";
import Loader from "../components/Loader";
import { getProductById, updateProduct } from "../api/productApi";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getProductById(id)
      .then((res) => setInitialData(res.data))
      .catch(() => toast.error("Could not load product."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      await updateProduct(id, formData);
      toast.success("Product updated.");
      navigate("/vendor/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update product.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">Edit Product</h3>
      <Card className="p-4 shadow-sm border-0">
        <ProductForm
          initialData={initialData}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Update Product"
        />
      </Card>
    </div>
  );
}

export default EditProduct;
