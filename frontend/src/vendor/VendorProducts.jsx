import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, Table, Badge, Button, Image } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import ConfirmationModal from "../components/ConfirmationModal";
import { getMyProducts, deleteProduct } from "../api/productApi";
import { getImageUrl } from "../utils/helpers";
import { formatCurrency } from "../utils/formatCurrency";

function VendorProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await getMyProducts();
      setProducts(res.data || []);
    } catch (err) {
      toast.error("Could not load your products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async () => {
    try {
      await deleteProduct(deleteTarget);
      toast.success("Product deleted.");
      setDeleteTarget(null);
      loadProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete product.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">My Products</h3>
        <Button as={Link} to="/vendor/products/add" variant="primary">
          + Add Product
        </Button>
      </div>

      {products.length === 0 ? (
        <Card className="p-5 text-center shadow-sm border-0">
          <p className="text-muted">You haven&apos;t added any products yet.</p>
        </Card>
      ) : (
        <Card className="shadow-sm border-0">
          <Table responsive hover className="align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td>
                    <Image
                      src={getImageUrl(p.mainImage)}
                      style={{ width: "40px", height: "40px", objectFit: "cover" }}
                      onError={(e) => (e.target.src = "/placeholder.svg")}
                    />
                  </td>
                  <td>{p.name}</td>
                  <td>{formatCurrency(p.price)}</td>
                  <td>{p.quantity}</td>
                  <td>
                    <Badge bg={p.isAvailable ? "success" : "secondary"}>
                      {p.isAvailable ? "Available" : "Out of Stock"}
                    </Badge>
                  </td>
                  <td className="d-flex gap-2">
                    <Button as={Link} to={`/vendor/products/edit/${p._id}`} size="sm" variant="outline-primary">
                      Edit
                    </Button>
                    <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(p._id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}

      <ConfirmationModal
        show={!!deleteTarget}
        title="Delete Product"
        message="Are you sure you want to delete this product?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default VendorProducts;
