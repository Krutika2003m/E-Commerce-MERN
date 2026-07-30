import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Container, Row, Col, Pagination } from "react-bootstrap";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

import ProductList from "../components/ProductList";
import ProductFilter from "../components/ProductFilter";
import SearchBar from "../components/SearchBar";
import { getAllProducts } from "../api/productApi";
import { getAllCategories } from "../api/categoryApi";
import { getAllBrands } from "../api/brandApi";
import { addToCart } from "../api/cartApi";

function Shop() {
  const { token } = useSelector((state) => state.auth);
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });

  const filters = {
    search: searchParams.get("search") || "",
    categoryId: searchParams.get("categoryId") || "",
    brandId: searchParams.get("brandId") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    sort: searchParams.get("sort") || "latest",
    page: searchParams.get("page") || "1",
  };

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters, limit: 12 };
      Object.keys(params).forEach((k) => !params[k] && delete params[k]);

      const res = await getAllProducts(params);
      setProducts(res.data || []);
      setPagination({
        currentPage: res.currentPage || 1,
        totalPages: res.totalPages || 1,
      });
    } catch (err) {
      toast.error("Failed to load products.");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([getAllCategories(), getAllBrands()]);
        setCategories((catRes.data || []).filter((c) => c.isActive));
        setBrands((brandRes.data || []).filter((b) => b.isActive));
      } catch (err) {
        console.log("Filter load error:", err.message);
      }
    };
    loadFilters();
  }, []);

  const updateParams = (updates) => {
    const merged = { ...filters, ...updates, page: updates.page || "1" };
    const params = {};
    Object.keys(merged).forEach((k) => {
      if (merged[k]) params[k] = merged[k];
    });
    setSearchParams(params);
  };

  const handleAddToCart = async (product) => {
    if (!token) {
      toast.info("Please login to add items to your cart.");
      return;
    }
    try {
      await addToCart({ productId: product._id, quantity: 1 });
      toast.success("Added to cart!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add to cart.");
    }
  };

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h3 className="fw-bold mb-3">Shop</h3>
          <SearchBar
            initialValue={filters.search}
            onSearch={(term) => updateParams({ search: term })}
          />
        </Col>
      </Row>

      <Row>
        <Col lg={3} className="mb-4">
          <ProductFilter
            brands={brands}
            categories={categories}
            filters={filters}
            onChange={(f) => updateParams(f)}
            onReset={() => setSearchParams({})}
          />
        </Col>

        <Col lg={9}>
          <ProductList
            products={products}
            loading={loading}
            onAddToCart={handleAddToCart}
          />

          {pagination.totalPages > 1 && (
            <Pagination className="justify-content-center mt-4">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
                (p) => (
                  <Pagination.Item
                    key={p}
                    active={p === pagination.currentPage}
                    onClick={() => updateParams({ page: String(p) })}
                  >
                    {p}
                  </Pagination.Item>
                )
              )}
            </Pagination>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default Shop;
