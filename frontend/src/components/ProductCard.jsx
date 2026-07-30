import { Link } from "react-router-dom";
import { Card, Badge, Button } from "react-bootstrap";
import { FaShoppingCart } from "react-icons/fa";

import Rating from "./Rating";
import { getImageUrl } from "../utils/helpers";
import { formatCurrency } from "../utils/formatCurrency";
import { getDiscountedPrice } from "../utils/calculatePrice";

function ProductCard({ product, onAddToCart }) {
  if (!product) return null;

  const finalPrice = getDiscountedPrice(product.price, product.discount);

  return (
    <Card className="h-100 shadow-sm border-0 product-card">
      <Link to={`/product/${product._id}`}>
        <div style={{ height: "200px", overflow: "hidden" }}>
          <Card.Img
            variant="top"
            src={getImageUrl(product.mainImage)}
            alt={product.name}
            style={{ height: "200px", objectFit: "cover" }}
            onError={(e) => (e.target.src = "/placeholder.svg")}
          />
        </div>
      </Link>

      <Card.Body className="d-flex flex-column">
        {product.discount > 0 && (
          <Badge bg="danger" className="mb-2 align-self-start">
            {product.discount}% OFF
          </Badge>
        )}

        <Link
          to={`/product/${product._id}`}
          className="text-decoration-none text-dark"
        >
          <Card.Title
            className="fs-6 fw-semibold text-truncate"
            title={product.name}
          >
            {product.name}
          </Card.Title>
        </Link>

        <Rating value={product.averageRating || 0} count={product.numReviews || 0} />

        <div className="d-flex align-items-center gap-2 mt-2">
          <span className="fw-bold fs-5">{formatCurrency(finalPrice)}</span>
          {product.discount > 0 && (
            <span className="text-muted text-decoration-line-through small">
              {formatCurrency(product.price)}
            </span>
          )}
        </div>

        {!product.isAvailable && (
          <Badge bg="secondary" className="mt-2 align-self-start">
            Out of Stock
          </Badge>
        )}

        <Button
          variant="primary"
          size="sm"
          className="mt-auto pt-2"
          disabled={!product.isAvailable}
          onClick={() => onAddToCart && onAddToCart(product)}
        >
          <FaShoppingCart className="me-2" />
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
