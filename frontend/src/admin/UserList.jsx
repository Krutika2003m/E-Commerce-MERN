import { useEffect, useState } from "react";
import { Card, Table, Badge, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";

import Loader from "../components/Loader";
import ConfirmationModal from "../components/ConfirmationModal";
import { getAllUsers, updateUserStatus, updateUserRole, deleteUser } from "../api/userApi";
import { formatDate } from "../utils/helpers";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const res = await getAllUsers();
      setUsers(res.data || []);
    } catch (err) {
      toast.error("Could not load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleToggleStatus = async (id) => {
    try {
      await updateUserStatus(id, {});
      toast.success("Status updated.");
      loadUsers();
    } catch (err) {
      toast.error("Could not update status.");
    }
  };

  const handleRoleChange = async (id, role) => {
    try {
      await updateUserRole(id, role);
      toast.success("Role updated.");
      loadUsers();
    } catch (err) {
      toast.error("Could not update role.");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteUser(deleteTarget);
      toast.success("User deleted.");
      setDeleteTarget(null);
      loadUsers();
    } catch (err) {
      toast.error("Could not delete user.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h3 className="fw-bold mb-4">Manage Users</h3>

      <Card className="shadow-sm border-0">
        <Table responsive hover className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td style={{ width: "140px" }}>
                  <Form.Select
                    size="sm"
                    value={u.role}
                    onChange={(e) => handleRoleChange(u._id, e.target.value)}
                  >
                    <option value="Customer">Customer</option>
                    <option value="Vendor">Vendor</option>
                    <option value="Admin">Admin</option>
                  </Form.Select>
                </td>
                <td>
                  <Badge bg={u.isActive ? "success" : "secondary"}>
                    {u.isActive ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td>{formatDate(u.createdAt)}</td>
                <td className="d-flex gap-2">
                  <Button size="sm" variant="outline-secondary" onClick={() => handleToggleStatus(u._id)}>
                    {u.isActive ? "Deactivate" : "Activate"}
                  </Button>
                  <Button size="sm" variant="outline-danger" onClick={() => setDeleteTarget(u._id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>

      <ConfirmationModal
        show={!!deleteTarget}
        title="Delete User"
        message="This will permanently delete the user account. Continue?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default UserList;
