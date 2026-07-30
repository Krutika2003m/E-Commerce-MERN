import { useEffect, useState } from "react";
import { Row, Col, Card, Table, Badge } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import axiosInstance from "../api/axiosInstance";
import { formatCurrency } from "../utils/formatCurrency";
import { formatDate, statusVariant } from "../utils/helpers";

function StatCard({ label, value, color }) {
  return (
    <Card className={`p-3 shadow-sm border-0 border-start border-4 border-${color}`}>
      <div className="text-muted small">{label}</div>
      <div className="fs-3 fw-bold">{value}</div>
    </Card>
  );
}

function VendorDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosInstance.get("/dashboard/vendor");
        setStats(res.data.data);
      } catch (err) {
        toast.error("Could not load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader />;
  if (!stats) return null;

  return (
    <div>
      <h3 className="fw-bold mb-4">Vendor Dashboard</h3>

      <Row className="g-3 mb-4">
        <Col md={4} sm={6}><StatCard label="Total Products" value={stats.totalProducts} color="primary" /></Col>
        <Col md={4} sm={6}><StatCard label="Active Products" value={stats.activeProducts} color="success" /></Col>
        <Col md={4} sm={6}><StatCard label="Out of Stock" value={stats.outOfStockProducts} color="danger" /></Col>
        <Col md={4} sm={6}><StatCard label="Products Sold" value={stats.totalProductsSold} color="info" /></Col>
        <Col md={4} sm={6}><StatCard label="Total Orders" value={stats.totalVendorOrders} color="secondary" /></Col>
        <Col md={4} sm={6}><StatCard label="Revenue" value={formatCurrency(stats.vendorRevenue)} color="success" /></Col>
      </Row>

      <Card className="p-3 shadow-sm border-0">
        <h5 className="fw-bold mb-3">Recent Orders</h5>
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Items</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders.map((o) => (
              <tr key={o._id}>
                <td className="text-muted small">#{o._id.slice(-8).toUpperCase()}</td>
                <td>{formatDate(o.createdAt)}</td>
                <td>{o.items.length} item(s)</td>
                <td><Badge bg={statusVariant(o.orderStatus)}>{o.orderStatus}</Badge></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

export default VendorDashboard;
