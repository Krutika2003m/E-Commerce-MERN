import { Outlet, NavLink } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="d-flex">

      {/* Sidebar */}

      <div
        className="bg-dark text-white p-3"
        style={{
          width: "260px",
          minHeight: "100vh",
        }}
      >
        <h3 className="mb-4">Admin Panel</h3>

        <ul className="nav flex-column">

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/admin/dashboard">
              Dashboard
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/admin/users">
              Users
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/admin/brands">
              Brands
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/admin/categories">
              Categories
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/admin/products">
              Products
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/admin/orders">
              Orders
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/admin/reviews">
              Reviews
            </NavLink>
          </li>

        </ul>

      </div>

      {/* Content */}

      <div className="flex-grow-1 bg-light p-4">
        <Outlet />
      </div>

    </div>
  );
}

export default AdminLayout;