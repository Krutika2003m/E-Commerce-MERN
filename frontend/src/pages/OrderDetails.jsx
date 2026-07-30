import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Badge, Button, Image } from "react-bootstrap";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

import Loader from "../components/Loader";
import ConfirmationModal from "../components/ConfirmationModal";
import { getOrderById, cancelOrder } from "../api/orderApi";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate, statusVariant, getImageUrl } from "../utils/helpers";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const loadOrder = async () => {
    setLoading(true);
    try {
      const res = await getOrderById(id);
      setOrder(res.data);
    } catch (err) {
      toast.error("Order not found.");
      navigate("/orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleCancel = async () => {
    try {
      setCancelling(true);
      await cancelOrder(id);
      toast.success("Order cancelled.");
      setShowConfirm(false);
      loadOrder();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel order.");
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <Loader />;
  if (!order) return null;

  const canCancel =
    order.userId === user?._id || order.userId?._id === user?._id
      ? !["Delivered", "Cancelled"].includes(order.orderStatus)
      : false;

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">Order #{order._id.slice(-8).toUpperCase()}</h3>
        <Badge bg={statusVariant(order.orderStatus)} className="fs-6">
          {order.orderStatus}
        </Badge>
      </div>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="p-4 shadow-sm border-0 mb-4">
            <h5 className="fw-bold mb-3">Items</h5>
            {order.orderItems.map((item) => (
              <div key={item.productId} className="d-flex align-items-center gap-3 py-2 border-bottom">
                <Image
                  src={getImageUrl(item.productImage)}
                  style={{ width: "60px", height: "60px", objectFit: "cover" }}
                  rounded
                  onError={(e) => (e.target.src = "/placeholder.svg")}
                />
                <div className="flex-grow-1">
                  <div className="fw-semibold">{item.productName}</div>
                  <div className="text-muted small">Qty: {item.quantity}</div>
                </div>
                <div className="fw-semibold">{formatCurrency(item.price * item.quantity)}</div>
              </div>
            ))}
          </Card>

          <Card className="p-4 shadow-sm border-0">
            <h5 className="fw-bold mb-3">Shipping Address</h5>
            <p className="mb-1">{order.shippingAddress?.street}</p>
            <p className="mb-1">
              {order.shippingAddress?.city}, {order.shippingAddress?.state}
            </p>
            <p className="mb-0">
              {order.shippingAddress?.country} - {order.shippingAddress?.pincode}
            </p>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="p-4 shadow-sm border-0">
            <h5 className="fw-bold mb-3">Order Summary</h5>
            <div className="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Shipping</span>
              <span>{order.shippingCharge === 0 ? "Free" : formatCurrency(order.shippingCharge)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5 mb-3">
              <span>Total</span>
              <span>{formatCurrency(order.totalAmount)}</span>
            </div>
            <div className="small text-muted mb-1">
              Payment: {order.paymentMethod} ({order.paymentStatus})
            </div>
            <div className="small text-muted mb-3">Placed on {formatDate(order.createdAt)}</div>

            {canCancel && (
              <Button variant="outline-danger" onClick={() => setShowConfirm(true)}>
                Cancel Order
              </Button>
            )}
          </Card>
        </Col>
      </Row>

      <ConfirmationModal
        show={showConfirm}
        title="Cancel Order"
        message="Are you sure you want to cancel this order? This cannot be undone."
        confirmText={cancelling ? "Cancelling..." : "Yes, Cancel"}
        onConfirm={handleCancel}
        onCancel={() => setShowConfirm(false)}
      />
    </Container>
  );
}

export default OrderDetails;
