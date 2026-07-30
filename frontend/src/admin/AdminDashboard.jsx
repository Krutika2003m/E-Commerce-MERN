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

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axiosInstance.get("/dashboard/admin");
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
      <h3 className="fw-bold mb-4">Admin Dashboard</h3>

      <Row className="g-3 mb-4">
        <Col md={3} sm={6}><StatCard label="Total Users" value={stats.totalUsers} color="primary" /></Col>
        <Col md={3} sm={6}><StatCard label="Customers" value={stats.totalCustomers} color="info" /></Col>
        <Col md={3} sm={6}><StatCard label="Vendors" value={stats.totalVendors} color="secondary" /></Col>
        <Col md={3} sm={6}><StatCard label="Total Products" value={stats.totalProducts} color="success" /></Col>
        <Col md={3} sm={6}><StatCard label="Total Brands" value={stats.totalBrands} color="warning" /></Col>
        <Col md={3} sm={6}><StatCard label="Total Categories" value={stats.totalCategories} color="dark" /></Col>
        <Col md={3} sm={6}><StatCard label="Total Orders" value={stats.totalOrders} color="primary" /></Col>
        <Col md={3} sm={6}><StatCard label="Total Sales" value={formatCurrency(stats.totalSales)} color="success" /></Col>
      </Row>

      <Row className="g-3 mb-4">
        <Col md={4}><StatCard label="Pending Orders" value={stats.pendingOrders} color="warning" /></Col>
        <Col md={4}><StatCard label="Delivered Orders" value={stats.deliveredOrders} color="success" /></Col>
        <Col md={4}><StatCard label="Cancelled Orders" value={stats.cancelledOrders} color="danger" /></Col>
      </Row>

      <Card className="p-3 shadow-sm border-0">
        <h5 className="fw-bold mb-3">Recent Orders</h5>
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {stats.recentOrders.map((o) => (
              <tr key={o._id}>
                <td className="text-muted small">#{o._id.slice(-8).toUpperCase()}</td>
                <td>{o.userId?.name || "-"}</td>
                <td>{formatDate(o.createdAt)}</td>
                <td><Badge bg={statusVariant(o.orderStatus)}>{o.orderStatus}</Badge></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
}

export default AdminDashboard;
