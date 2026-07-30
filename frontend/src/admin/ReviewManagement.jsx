import { useEffect, useState } from "react";
import { Card, Form, Table, Button, Badge } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import ConfirmationModal from "../components/ConfirmationModal";
import { getAllProducts } from "../api/productApi";
import { getReviews, deleteReview } from "../api/reviewApi";
import { formatDate } from "../utils/helpers";
import Rating from "../components/Rating";

function ReviewManagement() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    getAllProducts({ limit: 100 })
      .then((res) => {
        setProducts(res.data || []);
        if (res.data?.length) setSelectedProduct(res.data[0]._id);
      })
      .finally(() => setLoading(false));
  }, []);

  const loadReviews = async (productId) => {
    if (!productId) return;
    try {
      const res = await getReviews(productId);
      setReviews(res.data || []);
    } catch (err) {
      toast.error("Could not load reviews.");
    }
  };

  useEffect(() => {
    loadReviews(selectedProduct);
  }, [selectedProduct]);

  const handleDelete = async () => {
    try {
      await deleteReview(selectedProduct, deleteTarget);
      toast.success("Review deleted.");
      setDeleteTarget(null);
      loadReviews(selectedProduct);
    } catch (err) {
      toast.error("Could not delete review.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">Manage Reviews</h3>

      <Card className="p-3 shadow-sm border-0 mb-3">
        <Form.Group>
          <Form.Label className="small fw-semibold">Select Product</Form.Label>
          <Form.Select value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)}>
            {products.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
      </Card>

      <Card className="shadow-sm border-0">
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Customer</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {reviews.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-muted py-4">
                  No reviews for this product.
                </td>
              </tr>
            )}
            {reviews.map((r) => (
              <tr key={r._id}>
                <td>{r.userId?.name || "Anonymous"}</td>
                <td><Rating value={r.rating} count={undefined} /></td>
                <td>{r.comment}</td>
                <td>{formatDate(r.createdAt)}</td>
                <td>
                  <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(r._id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      <ConfirmationModal
        show={!!deleteTarget}
        title="Delete Review"
        message="Are you sure you want to delete this review?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default ReviewManagement;
