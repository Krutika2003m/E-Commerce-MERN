import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import { getMyCart } from "../api/cartApi";
import { placeOrder } from "../api/orderApi";
import { formatCurrency } from "../utils/formatCurrency";
import { isValidContactNo } from "../utils/validation";

function Checkout() {
  const navigate = useNavigate();
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    contactNumber: "",
    street: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
    paymentMethod: "COD",
  });

  useEffect(() => {
    const loadCart = async () => {
      try {
        const res = await getMyCart();
        if (!res.data.items || res.data.items.length === 0) {
          toast.info("Your cart is empty.");
          navigate("/cart");
          return;
        }
        setCartData(res.data);
      } catch (err) {
        toast.error("Could not load cart.");
      } finally {
        setLoading(false);
      }
    };
    loadCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const { name, contactNumber, street, city, state, country, pincode } = form;
    if (!name || !contactNumber || !street || !city || !state || !country || !pincode) {
      setError("Please fill in all shipping address fields.");
      return;
    }
    if (!isValidContactNo(contactNumber)) {
      setError("Contact number must be 10 digits.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await placeOrder({
        shippingAddress: { street, city, state, country, pincode },
        paymentMethod: form.paymentMethod,
      });
      toast.success("Order placed successfully!");
      navigate(`/order/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not place order.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <Container>
      <h3 className="fw-bold mb-4">Checkout</h3>
      <Row className="g-4">
        <Col lg={7}>
          <Card className="p-4 shadow-sm border-0">
            <h5 className="fw-bold mb-3">Shipping Address</h5>
            {error && <Alert variant="danger">{error}</Alert>}

            <Form onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control name="name" value={form.name} onChange={handleChange} required />
                </Col>
                <Col md={6}>
                  <Form.Label>Contact Number</Form.Label>
                  <Form.Control
                    name="contactNumber"
                    value={form.contactNumber}
                    onChange={handleChange}
                    required
                  />
                </Col>
                <Col xs={12}>
                  <Form.Label>Street / House No. / Area</Form.Label>
                  <Form.Control name="street" value={form.street} onChange={handleChange} required />
                </Col>
                <Col md={6}>
                  <Form.Label>City</Form.Label>
                  <Form.Control name="city" value={form.city} onChange={handleChange} required />
                </Col>
                <Col md={6}>
                  <Form.Label>State</Form.Label>
                  <Form.Control name="state" value={form.state} onChange={handleChange} required />
                </Col>
                <Col md={6}>
                  <Form.Label>Country</Form.Label>
                  <Form.Control name="country" value={form.country} onChange={handleChange} required />
                </Col>
                <Col md={6}>
                  <Form.Label>Pincode</Form.Label>
                  <Form.Control name="pincode" value={form.pincode} onChange={handleChange} required />
                </Col>
              </Row>

              <h5 className="fw-bold mt-4 mb-3">Payment Method</h5>
              <Form.Check
                type="radio"
                label="Cash on Delivery"
                name="paymentMethod"
                value="COD"
                checked={form.paymentMethod === "COD"}
                onChange={handleChange}
                className="mb-2"
              />
              <Form.Check
                type="radio"
                label="Online Payment (coming soon)"
                name="paymentMethod"
                value="ONLINE"
                checked={form.paymentMethod === "ONLINE"}
                onChange={handleChange}
                disabled
              />

              <Button type="submit" variant="primary" size="lg" className="w-100 mt-4" disabled={submitting}>
                {submitting ? "Placing Order..." : "Place Order"}
              </Button>
            </Form>
          </Card>
        </Col>

        <Col lg={5}>
          <Card className="p-4 shadow-sm border-0">
            <h5 className="fw-bold mb-3">Order Summary</h5>
            {cartData.items.map((item) => (
              <div key={item.product._id} className="d-flex justify-content-between mb-2 small">
                <span>
                  {item.product.name} x {item.quantity}
                </span>
                <span>{formatCurrency(item.itemTotal)}</span>
              </div>
            ))}
            <hr />
            <div className="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>{formatCurrency(cartData.subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2 text-success">
              <span>Discount</span>
              <span>-{formatCurrency(cartData.totalDiscount)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Delivery</span>
              <span>{cartData.finalAmount >= 1000 ? "Free" : formatCurrency(100)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Total</span>
              <span>
                {formatCurrency(
                  cartData.finalAmount + (cartData.finalAmount >= 1000 ? 0 : 100)
                )}
              </span>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Checkout;
