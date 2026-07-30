import { Row, Col, Button, Image } from "react-bootstrap";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

import { getImageUrl } from "../utils/helpers";
import { formatCurrency } from "../utils/formatCurrency";
import { getDiscountedPrice } from "../utils/calculatePrice";

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const product = item.product || item.productId;
  if (!product) return null;

  const finalPrice = getDiscountedPrice(product.price, product.discount);
  const itemTotal = finalPrice * item.quantity;

  return (
    <Row className="align-items-center py-3 border-bottom g-3">
      <Col xs={3} md={2}>
        <Image
          src={getImageUrl(product.mainImage)}
          alt={product.name}
          rounded
          fluid
          onError={(e) => (e.target.src = "/placeholder.svg")}
        />
      </Col>

      <Col xs={9} md={4}>
        <div className="fw-semibold">{product.name}</div>
        <div className="text-muted small">
          {formatCurrency(finalPrice)} each
        </div>
      </Col>

      <Col xs={6} md={3}>
        <div className="d-flex align-items-center gap-2">
          <Button
            size="sm"
            variant="outline-secondary"
            onClick={() => onDecrease(product._id, item.quantity)}
            disabled={item.quantity <= 1}
          >
            <FaMinus />
          </Button>
          <span className="px-2">{item.quantity}</span>
          <Button
            size="sm"
            variant="outline-secondary"
            onClick={() => onIncrease(product._id, item.quantity)}
          >
            <FaPlus />
          </Button>
        </div>
      </Col>

      <Col xs={4} md={2} className="fw-bold">
        {formatCurrency(itemTotal)}
      </Col>

      <Col xs={2} md={1}>
        <Button
          variant="link"
          className="text-danger p-0"
          onClick={() => onRemove(product._id)}
        >
          <FaTrash />
        </Button>
      </Col>
    </Row>
  );
}

export default CartItem;
