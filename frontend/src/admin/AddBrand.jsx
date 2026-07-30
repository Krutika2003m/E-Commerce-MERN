import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { toast } from "react-toastify";

import { createBrand, updateBrand, getBrandById } from "../api/brandApi";

function AddBrand() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({ brandName: "", description: "" });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      getBrandById(id).then((res) => {
        setForm({
          brandName: res.data.brandName,
          description: res.data.description || "",
        });
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.brandName) {
      setError("Brand name is required.");
      return;
    }

    const formData = new FormData();
    formData.append("brandName", form.brandName);
    formData.append("description", form.description);
    if (file) formData.append("brandLogo", file);

    try {
      setSubmitting(true);
      if (isEdit) {
        await updateBrand(id, formData);
        toast.success("Brand updated.");
      } else {
        await createBrand(formData);
        toast.success("Brand created.");
      }
      navigate("/admin/brands");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save brand.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-4">{isEdit ? "Edit Brand" : "Add Brand"}</h3>
      <Card className="p-4 shadow-sm border-0" style={{ maxWidth: "500px" }}>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Brand Name</Form.Label>
            <Form.Control
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Brand Logo</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
          </Form.Group>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : isEdit ? "Update Brand" : "Create Brand"}
          </Button>
        </Form>
      </Card>
    </div>
  );
}

export default AddBrand;
