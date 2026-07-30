import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, Table, Badge, Button, Image } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import ConfirmationModal from "../components/ConfirmationModal";
import { getAllCategories, deleteCategory } from "../api/categoryApi";
import { getImageUrl } from "../utils/helpers";

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await getAllCategories();
      setCategories(res.data || []);
    } catch (err) {
      toast.error("Could not load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleDelete = async () => {
    try {
      await deleteCategory(deleteTarget);
      toast.success("Category deleted.");
      setDeleteTarget(null);
      loadCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete category.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">Manage Categories</h3>
        <Button as={Link} to="/admin/categories/add" variant="primary">
          + Add Category
        </Button>
      </div>

      <Card className="shadow-sm border-0">
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c._id}>
                <td>
                  <Image
                    src={getImageUrl(c.categoryImage)}
                    style={{ width: "40px", height: "40px", objectFit: "contain" }}
                    onError={(e) => (e.target.src = "/placeholder.svg")}
                  />
                </td>
                <td>{c.categoryName}</td>
                <td>
                  <Badge bg={c.isActive ? "success" : "secondary"}>
                    {c.isActive ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td className="d-flex gap-2">
                  <Button as={Link} to={`/admin/categories/edit/${c._id}`} size="sm" variant="outline-primary">
                    Edit
                  </Button>
                  <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(c._id)}>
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
        title="Delete Category"
        message="Are you sure you want to delete this category?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default CategoryList;
