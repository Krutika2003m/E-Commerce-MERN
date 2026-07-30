import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, Table, Badge, Button, Image } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import ConfirmationModal from "../components/ConfirmationModal";
import { getAllBrands, deleteBrand } from "../api/brandApi";
import { getImageUrl } from "../utils/helpers";

function BrandList() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadBrands = async () => {
    setLoading(true);
    try {
      const res = await getAllBrands();
      setBrands(res.data || []);
    } catch (err) {
      toast.error("Could not load brands.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBrands();
  }, []);

  const handleDelete = async () => {
    try {
      await deleteBrand(deleteTarget);
      toast.success("Brand deleted.");
      setDeleteTarget(null);
      loadBrands();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete brand.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">Manage Brands</h3>
        <Button as={Link} to="/admin/brands/add" variant="primary">
          + Add Brand
        </Button>
      </div>

      <Card className="shadow-sm border-0">
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Logo</th>
              <th>Name</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {brands.map((b) => (
              <tr key={b._id}>
                <td>
                  <Image
                    src={getImageUrl(b.brandLogo)}
                    style={{ width: "40px", height: "40px", objectFit: "contain" }}
                    onError={(e) => (e.target.src = "/placeholder.svg")}
                  />
                </td>
                <td>{b.brandName}</td>
                <td>
                  <Badge bg={b.isActive ? "success" : "secondary"}>
                    {b.isActive ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td className="d-flex gap-2">
                  <Button as={Link} to={`/admin/brands/edit/${b._id}`} size="sm" variant="outline-primary">
                    Edit
                  </Button>
                  <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(b._id)}>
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
        title="Delete Brand"
        message="Are you sure you want to delete this brand?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default BrandList;
