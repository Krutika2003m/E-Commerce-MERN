import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Container, Row, Col, Badge, Button, Form, Card, ListGroup } from "react-bootstrap";
import { toast } from "react-toastify";

import Rating from "../components/Rating";
import Loader from "../components/Loader";
import ProductList from "../components/ProductList";
import { getProductById, getProductsByCategory } from "../api/productApi";
import { addReview, getReviews, deleteReview } from "../api/reviewApi";
import { addToCart } from "../api/cartApi";
import { getImageUrl, formatDate } from "../utils/helpers";
import { formatCurrency } from "../utils/formatCurrency";
import { getDiscountedPrice } from "../utils/calculatePrice";

function ProductDetails() {
  const { id } = useParams();
  const { token, user } = useSelector((state) => state.auth);

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState([]);

  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadProduct = async () => {
    setLoading(true);
    try {
      const res = await getProductById(id);
      setProduct(res.data);
      setActiveImage(res.data.mainImage);
      setQuantity(1);

      if (res.data.categoryId?._id) {
        const relRes = await getProductsByCategory(res.data.categoryId._id);
        setRelated((relRes.data || []).filter((p) => p._id !== id).slice(0, 4));
      }
    } catch (err) {
      toast.error("Product not found.");
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      const res = await getReviews(id);
      setReviews(res.data || []);
    } catch (err) {
      console.log("Review load error", err.message);
    }
  };

  useEffect(() => {
    loadProduct();
    loadReviews();
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddToCart = async () => {
    if (!token) {
      toast.info("Please login to add items to your cart.");
      return;
    }
    try {
      await addToCart({ productId: product._id, quantity });
      toast.success("Added to cart!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not add to cart.");
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.comment.trim()) {
      toast.error("Please write a comment.");
      return;
    }
    try {
      setSubmittingReview(true);
      await addReview(id, reviewForm);
      toast.success("Review added!");
      setReviewForm({ rating: 5, comment: "" });
      loadReviews();
      loadProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await deleteReview(id, reviewId);
      toast.success("Review deleted.");
      loadReviews();
      loadProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete review.");
    }
  };

  if (loading) return <Loader />;
  if (!product) return <Container className="py-5 text-center">Product not found.</Container>;

  const finalPrice = getDiscountedPrice(product.price, product.discount);
  const allImages = [product.mainImage, ...(product.productImages || [])].filter(Boolean);
  const alreadyReviewed = reviews.some((r) => r.userId?._id === user?._id);

  return (
    <Container>
      <Row className="g-4">
        <Col md={5}>
          <div className="bg-white rounded shadow-sm p-3 mb-3">
            <img
              src={getImageUrl(activeImage)}
              alt={product.name}
              className="w-100"
              style={{ height: "350px", objectFit: "contain" }}
              onError={(e) => (e.target.src = "/placeholder.svg")}
            />
          </div>
          <div className="d-flex gap-2">
            {allImages.map((img) => (
              <img
                key={img}
                src={getImageUrl(img)}
                alt="thumbnail"
                onClick={() => setActiveImage(img)}
                className={`rounded border ${activeImage === img ? "border-primary" : ""}`}
                style={{ width: "60px", height: "60px", objectFit: "cover", cursor: "pointer" }}
                onError={(e) => (e.target.src = "/placeholder.svg")}
              />
            ))}
          </div>
        </Col>

        <Col md={7}>
          <h3 className="fw-bold">{product.name}</h3>

          <div className="d-flex align-items-center gap-3 mb-2">
            <Rating value={product.averageRating || 0} count={product.numReviews || 0} />
            {product.brandId?.brandName && (
              <span className="text-muted small">Brand: {product.brandId.brandName}</span>
            )}
          </div>

          {product.categoryId?.categoryName && (
            <Badge bg="light" text="dark" className="border mb-3">
              {product.categoryId.categoryName}
            </Badge>
          )}

          <div className="d-flex align-items-center gap-3 mb-3">
            <span className="fs-3 fw-bold">{formatCurrency(finalPrice)}</span>
            {product.discount > 0 && (
              <>
                <span className="text-muted text-decoration-line-through">
                  {formatCurrency(product.price)}
                </span>
                <Badge bg="danger">{product.discount}% OFF</Badge>
              </>
            )}
          </div>

          <p className="text-muted">{product.description}</p>

          <p className="mb-3">
            {product.isAvailable ? (
              <Badge bg="success">In Stock ({product.quantity} available)</Badge>
            ) : (
              <Badge bg="secondary">Out of Stock</Badge>
            )}
          </p>

          {product.isAvailable && (
            <div className="d-flex align-items-center gap-3 mb-3">
              <Form.Select
                style={{ width: "90px" }}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              >
                {Array.from({ length: Math.min(product.quantity, 10) }, (_, i) => i + 1).map(
                  (n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  )
                )}
              </Form.Select>

              <Button variant="primary" size="lg" onClick={handleAddToCart}>
                Add to Cart
              </Button>
            </div>
          )}
        </Col>
      </Row>

      {/* Reviews */}
      <Row className="mt-5">
        <Col md={8}>
          <h5 className="fw-bold mb-3">Customer Reviews ({reviews.length})</h5>

          {reviews.length === 0 && <p className="text-muted">No reviews yet.</p>}

          <ListGroup variant="flush">
            {reviews.map((r) => (
              <ListGroup.Item key={r._id} className="px-0">
                <div className="d-flex justify-content-between">
                  <div>
                    <div className="fw-semibold">{r.userId?.name || "Anonymous"}</div>
                    <Rating value={r.rating} count={undefined} />
                  </div>
                  <div className="text-end">
                    <div className="text-muted small">{formatDate(r.createdAt)}</div>
                    {(r.userId?._id === user?._id || user?.role === "Admin") && (
                      <Button
                        variant="link"
                        size="sm"
                        className="text-danger p-0"
                        onClick={() => handleDeleteReview(r._id)}
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                </div>
                <p className="mb-0 mt-1">{r.comment}</p>
              </ListGroup.Item>
            ))}
          </ListGroup>

          {token && user?.role === "Customer" && !alreadyReviewed && (
            <Card className="mt-4 p-3 border-0 shadow-sm">
              <h6 className="fw-bold">Write a Review</h6>
              <Form onSubmit={handleReviewSubmit}>
                <Form.Group className="mb-2">
                  <Form.Label className="small">Rating</Form.Label>
                  <Form.Select
                    style={{ width: "120px" }}
                    value={reviewForm.rating}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                    }
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Star{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Share your thoughts about this product..."
                    value={reviewForm.comment}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, comment: e.target.value })
                    }
                  />
                </Form.Group>
                <Button type="submit" disabled={submittingReview}>
                  {submittingReview ? "Submitting..." : "Submit Review"}
                </Button>
              </Form>
            </Card>
          )}

          {!token && (
            <p className="text-muted mt-3">
              <Link to="/login">Login</Link> to write a review.
            </p>
          )}
        </Col>
      </Row>

      {/* Related products */}
      {related.length > 0 && (
        <Row className="mt-5">
          <Col>
            <h5 className="fw-bold mb-3">Related Products</h5>
            <ProductList products={related} />
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default ProductDetails;
