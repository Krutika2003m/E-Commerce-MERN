import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Carousel, Badge } from "react-bootstrap";
import { toast } from "react-toastify";

import ProductList from "../components/ProductList";
import { getFeaturedProducts, getLatestProducts, getTopRatedProducts } from "../api/productApi";
import { getAllCategories as getAllCategoriesApi } from "../api/categoryApi";
import { getAllBrands as getAllBrandsApi } from "../api/brandApi";
import { addToCart } from "../api/cartApi";
import { getImageUrl } from "../utils/helpers";
import { useSelector } from "react-redux";

function Home() {
  const { token } = useSelector((state) => state.auth);

  const [featured, setFeatured] = useState([]);
  const [latest, setLatest] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadHome = async () => {
      try {
        const [featuredRes, latestRes, topRatedRes, categoriesRes, brandsRes] =
          await Promise.all([
            getFeaturedProducts(),
            getLatestProducts(),
            getTopRatedProducts(),
            getAllCategoriesApi(),
            getAllBrandsApi(),
          ]);

        setFeatured(featuredRes.data || []);
        setLatest(latestRes.data || []);
        setTopRated(topRatedRes.data || []);
        setCategories((categoriesRes.data || []).filter((c) => c.isActive));
        setBrands((brandsRes.data || []).filter((b) => b.isActive));
      } catch (err) {
        console.log("Home load error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    loadHome();
  }, []);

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
    <div>
      {/* Promotional banner */}
      <Carousel className="mb-5 shadow-sm rounded overflow-hidden">
        <Carousel.Item>
          <div
            className="d-flex align-items-center justify-content-center bg-primary text-white"
            style={{ height: "280px" }}
          >
            <div className="text-center">
              <h1 className="fw-bold">Big Savings, Every Day</h1>
              <p className="lead">Shop the latest arrivals across every category</p>
              <Link to="/shop" className="btn btn-light btn-lg mt-2">
                Shop Now
              </Link>
            </div>
          </div>
        </Carousel.Item>
        <Carousel.Item>
          <div
            className="d-flex align-items-center justify-content-center bg-dark text-white"
            style={{ height: "280px" }}
          >
            <div className="text-center">
              <h1 className="fw-bold">Top Rated Products</h1>
              <p className="lead">Loved by thousands of happy customers</p>
              <Link to="/shop" className="btn btn-outline-light btn-lg mt-2">
                Explore
              </Link>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>

      <Container>
        {/* Categories */}
        {categories.length > 0 && (
          <section className="mb-5">
            <h4 className="fw-bold mb-3">Shop by Category</h4>
            <Row className="g-3">
              {categories.map((cat) => (
                <Col key={cat._id} xs={6} sm={4} md={3} lg={2}>
                  <Link
                    to={`/shop?categoryId=${cat._id}`}
                    className="text-decoration-none text-dark"
                  >
                    <div className="text-center p-3 bg-white rounded shadow-sm h-100">
                      <img
                        src={getImageUrl(cat.categoryImage)}
                        alt={cat.categoryName}
                        style={{ width: "100%", height: "70px", objectFit: "contain" }}
                        onError={(e) => (e.target.src = "/placeholder.svg")}
                      />
                      <div className="small fw-semibold mt-2 text-truncate">
                        {cat.categoryName}
                      </div>
                    </div>
                  </Link>
                </Col>
              ))}
            </Row>
          </section>
        )}

        {/* Popular brands */}
        {brands.length > 0 && (
          <section className="mb-5">
            <h4 className="fw-bold mb-3">Popular Brands</h4>
            <div className="d-flex flex-wrap gap-2">
              {brands.map((b) => (
                <Link key={b._id} to={`/shop?brandId=${b._id}`}>
                  <Badge bg="light" text="dark" className="p-2 border">
                    {b.brandName}
                  </Badge>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Featured products */}
        <section className="mb-5">
          <h4 className="fw-bold mb-3">Featured Products</h4>
          <ProductList products={featured} loading={loading} onAddToCart={handleAddToCart} />
        </section>

        {/* Latest products */}
        <section className="mb-5">
          <h4 className="fw-bold mb-3">Latest Arrivals</h4>
          <ProductList products={latest} loading={loading} onAddToCart={handleAddToCart} />
        </section>

        {/* Top rated */}
        <section className="mb-5">
          <h4 className="fw-bold mb-3">Top Rated</h4>
          <ProductList products={topRated} loading={loading} onAddToCart={handleAddToCart} />
        </section>
      </Container>
    </div>
  );
}

export default Home;
