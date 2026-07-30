import { useEffect, useState } from "react";
import { Card, Table, Badge } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import { getVendorOrders } from "../api/orderApi";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate, statusVariant } from "../utils/helpers";

function VendorOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getVendorOrders();
        setOrders(res.data || []);
      } catch (err) {
        toast.error("Could not load orders.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">Orders Containing My Products</h3>

      {orders.length === 0 ? (
        <Card className="p-5 text-center shadow-sm border-0">
          <p className="text-muted">No orders yet.</p>
        </Card>
      ) : (
        <Card className="shadow-sm border-0">
          <Table responsive hover className="align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>My Items</th>
                <th>Total (mine)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const total = o.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
                return (
                  <tr key={o._id}>
                    <td className="text-muted small">#{o._id.slice(-8).toUpperCase()}</td>
                    <td>{formatDate(o.createdAt)}</td>
                    <td>
                      {o.items.map((i) => (
                        <div key={i.productId} className="small">
                          {i.productName} x {i.quantity}
                        </div>
                      ))}
                    </td>
                    <td className="fw-semibold">{formatCurrency(total)}</td>
                    <td>
                      <Badge bg={statusVariant(o.orderStatus)}>{o.orderStatus}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </Card>
      )}
    </div>
  );
}

export default VendorOrders;
