import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Card, Badge, Table } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import { getMyOrders } from "../api/orderApi";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate, statusVariant } from "../utils/helpers";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getMyOrders();
        setOrders(res.data || []);
      } catch (err) {
        toast.error("Could not load your orders.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;

  return (
    <Container>
      <h3 className="fw-bold mb-4">My Orders</h3>

      {orders.length === 0 ? (
        <Card className="p-5 text-center border-0 shadow-sm">
          <p className="text-muted mb-3">You haven&apos;t placed any orders yet.</p>
          <Link to="/shop" className="btn btn-primary mx-auto" style={{ width: "200px" }}>
            Start Shopping
          </Link>
        </Card>
      ) : (
        <Card className="shadow-sm border-0">
          <Table responsive hover className="mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="text-muted small">#{order._id.slice(-8).toUpperCase()}</td>
                  <td>{formatDate(order.createdAt)}</td>
                  <td>{order.orderItems.length} item(s)</td>
                  <td className="fw-semibold">{formatCurrency(order.totalAmount)}</td>
                  <td>
                    <Badge bg={statusVariant(order.orderStatus)}>{order.orderStatus}</Badge>
                  </td>
                  <td>
                    <Link to={`/order/${order._id}`} className="btn btn-sm btn-outline-primary">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </Container>
  );
}

export default MyOrders;
