import { useState, useEffect } from "react";
import { Form, Button, Card } from "react-bootstrap";

function ProductFilter({ brands = [], categories = [], filters, onChange, onReset }) {
  const [local, setLocal] = useState(filters);

  useEffect(() => {
    setLocal(filters);
  }, [filters]);

  const handleField = (field, value) => {
    setLocal((prev) => ({ ...prev, [field]: value }));
  };

  const apply = (e) => {
    e.preventDefault();
    onChange(local);
  };

  return (
    <Card className="p-3 shadow-sm border-0 mb-4 mb-lg-0">
      <Form onSubmit={apply}>
        <h6 className="fw-bold mb-3">Filters</h6>

        <Form.Group className="mb-3">
          <Form.Label className="small fw-semibold">Category</Form.Label>
          <Form.Select
            size="sm"
            value={local.categoryId || ""}
            onChange={(e) => handleField("categoryId", e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.categoryName}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className="small fw-semibold">Brand</Form.Label>
          <Form.Select
            size="sm"
            value={local.brandId || ""}
            onChange={(e) => handleField("brandId", e.target.value)}
          >
            <option value="">All Brands</option>
            {brands.map((b) => (
              <option key={b._id} value={b._id}>
                {b.brandName}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className="small fw-semibold">Price Range</Form.Label>
          <div className="d-flex gap-2">
            <Form.Control
              size="sm"
              type="number"
              placeholder="Min"
              min="0"
              value={local.minPrice || ""}
              onChange={(e) => handleField("minPrice", e.target.value)}
            />
            <Form.Control
              size="sm"
              type="number"
              placeholder="Max"
              min="0"
              value={local.maxPrice || ""}
              onChange={(e) => handleField("maxPrice", e.target.value)}
            />
          </div>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label className="small fw-semibold">Sort By</Form.Label>
          <Form.Select
            size="sm"
            value={local.sort || "latest"}
            onChange={(e) => handleField("sort", e.target.value)}
          >
            <option value="latest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
            <option value="nameAsc">Name: A-Z</option>
            <option value="nameDesc">Name: Z-A</option>
          </Form.Select>
        </Form.Group>

        <div className="d-flex gap-2">
          <Button type="submit" size="sm" variant="primary" className="flex-grow-1">
            Apply
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline-secondary"
            onClick={onReset}
          >
            Reset
          </Button>
        </div>
      </Form>
    </Card>
  );
}

export default ProductFilter;
