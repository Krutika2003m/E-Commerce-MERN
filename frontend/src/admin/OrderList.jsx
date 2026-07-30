import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, Table, Badge, Form } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import { getAllOrders, updateOrderStatus } from "../api/orderApi";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate, statusVariant } from "../utils/helpers";

const STATUSES = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"];

function OrderList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await getAllOrders({ limit: 50 });
      setOrders(res.data || []);
    } catch (err) {
      toast.error("Could not load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      toast.success("Order status updated.");
      loadOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update order status.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">Manage Orders</h3>

      <Card className="shadow-sm border-0">
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>
                  <Link to={`/order/${o._id}`} className="text-decoration-none">
                    #{o._id.slice(-8).toUpperCase()}
                  </Link>
                </td>
                <td>{o.userId?.name || "-"}</td>
                <td>{formatDate(o.createdAt)}</td>
                <td className="fw-semibold">{formatCurrency(o.totalAmount)}</td>
                <td>
                  <Badge bg={statusVariant(o.orderStatus)}>{o.orderStatus}</Badge>
                </td>
                <td style={{ width: "160px" }}>
                  <Form.Select
                    size="sm"
                    value={o.orderStatus}
                    disabled={["Delivered", "Cancelled"].includes(o.orderStatus)}
                    onChange={(e) => handleStatusChange(o._id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </Form.Select>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

export default OrderList;
