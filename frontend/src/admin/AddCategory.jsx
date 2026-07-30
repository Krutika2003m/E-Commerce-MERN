import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { toast } from "react-toastify";

import { createCategory, updateCategory, getCategoryById } from "../api/categoryApi";

function AddCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({ categoryName: "", description: "" });
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      getCategoryById(id).then((res) => {
        setForm({
          categoryName: res.data.categoryName,
          description: res.data.description || "",
        });
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.categoryName) {
      setError("Category name is required.");
      return;
    }

    const formData = new FormData();
    formData.append("categoryName", form.categoryName);
    formData.append("description", form.description);
    if (file) formData.append("categoryImage", file);

    try {
      setSubmitting(true);
      if (isEdit) {
        await updateCategory(id, formData);
        toast.success("Category updated.");
      } else {
        await createCategory(formData);
        toast.success("Category created.");
      }
      navigate("/admin/categories");
    } catch (err) {
      setError(err.response?.data?.message || "Could not save category.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h3 className="fw-bold mb-4">{isEdit ? "Edit Category" : "Add Category"}</h3>
      <Card className="p-4 shadow-sm border-0" style={{ maxWidth: "500px" }}>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Category Name</Form.Label>
            <Form.Control
              value={form.categoryName}
              onChange={(e) => setForm({ ...form, categoryName: e.target.value })}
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
            <Form.Label>Category Image</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
          </Form.Group>
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : isEdit ? "Update Category" : "Create Category"}
          </Button>
        </Form>
      </Card>
    </div>
  );
}

export default AddCategory;
