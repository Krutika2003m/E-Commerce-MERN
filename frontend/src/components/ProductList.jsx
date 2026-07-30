import { Row, Col } from "react-bootstrap";
import ProductCard from "./ProductCard";
import Loader from "./Loader";

function ProductList({ products = [], loading = false, onAddToCart }) {
  if (loading) return <Loader />;

  if (!products.length) {
    return (
      <div className="text-center py-5 text-muted">
        <h5>No products found.</h5>
      </div>
    );
  }

  return (
    <Row className="g-4">
      {products.map((product) => (
        <Col key={product._id} xs={12} sm={6} md={4} lg={3}>
          <ProductCard product={product} onAddToCart={onAddToCart} />
        </Col>
      ))}
    </Row>
  );
}

export default ProductList;
