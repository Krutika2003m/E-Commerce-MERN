import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card } from "react-bootstrap";
import { toast } from "react-toastify";

import ProductForm from "../components/ProductForm";
import Loader from "../components/Loader";
import { createProduct, updateProduct, getProductById } from "../api/productApi";

function AddProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      getProductById(id)
        .then((res) => setInitialData(res.data))
        .catch(() => toast.error("Could not load product."))
        .finally(() => setLoading(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      if (isEdit) {
        await updateProduct(id, formData);
        toast.success("Product updated.");
      } else {
        await createProduct(formData);
        toast.success("Product created.");
      }
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save product.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">{isEdit ? "Edit Product" : "Add Product"}</h3>
      <Card className="p-4 shadow-sm border-0">
        <ProductForm
          initialData={initialData}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel={isEdit ? "Update Product" : "Create Product"}
        />
      </Card>
    </div>
  );
}

export default AddProduct;
