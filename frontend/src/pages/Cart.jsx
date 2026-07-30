import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import CartItem from "../components/CartItem";
import { getMyCart, updateCartQuantity, removeCartItem, clearCart as clearCartApi } from "../api/cartApi";
import { formatCurrency } from "../utils/formatCurrency";

function Cart() {
  const navigate = useNavigate();
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadCart = async () => {
    setLoading(true);
    try {
      const res = await getMyCart();
      setCartData(res.data);
    } catch (err) {
      toast.error("Could not load your cart.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleQuantityChange = async (productId, quantity) => {
    try {
      await updateCartQuantity({ productId, quantity });
      loadCart();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update quantity.");
    }
  };

  const handleRemove = async (productId) => {
    try {
      await removeCartItem(productId);
      toast.success("Item removed.");
      loadCart();
    } catch (err) {
      toast.error("Could not remove item.");
    }
  };

  const handleClear = async () => {
    try {
      await clearCartApi();
      loadCart();
    } catch (err) {
      toast.error("Could not clear cart.");
    }
  };

  if (loading) return <Loader />;

  const items = cartData?.items || [];

  if (items.length === 0) {
    return (
      <Container className="py-5 text-center">
        <h4 className="fw-bold mb-3">Your cart is empty</h4>
        <Link to="/shop" className="btn btn-primary">
          Continue Shopping
        </Link>
      </Container>
    );
  }

  return (
    <Container>
      <h3 className="fw-bold mb-4">Shopping Cart</h3>
      <Row className="g-4">
        <Col lg={8}>
          <Card className="p-3 shadow-sm border-0">
            {items.map((item) => (
              <CartItem
                key={item.product._id}
                item={item}
                onIncrease={(id, qty) => handleQuantityChange(id, qty + 1)}
                onDecrease={(id, qty) => handleQuantityChange(id, qty - 1)}
                onRemove={handleRemove}
              />
            ))}
            <div className="text-end mt-3">
              <Button variant="outline-danger" size="sm" onClick={handleClear}>
                Clear Cart
              </Button>
            </div>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="p-3 shadow-sm border-0">
            <h5 className="fw-bold mb-3">Order Summary</h5>
            <div className="d-flex justify-content-between mb-2">
              <span>Products ({cartData.totalProducts})</span>
              <span>{formatCurrency(cartData.subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2 text-success">
              <span>Discount</span>
              <span>-{formatCurrency(cartData.totalDiscount)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
              <span>Total</span>
              <span>{formatCurrency(cartData.finalAmount)}</span>
            </div>
            <Button variant="primary" size="lg" onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </Button>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Cart;
