import { Outlet, NavLink } from "react-router-dom";

function VendorLayout() {
  return (
    <div className="d-flex">

      <div
        className="bg-primary text-white p-3"
        style={{
          width: "260px",
          minHeight: "100vh",
        }}
      >
        <h3 className="mb-4">Vendor Panel</h3>

        <ul className="nav flex-column">

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/vendor/dashboard">
              Dashboard
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/vendor/products">
              Products
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link text-white" to="/vendor/orders">
              Orders
            </NavLink>
          </li>

        </ul>

      </div>

      <div className="flex-grow-1 bg-light p-4">
        <Outlet />
      </div>

    </div>
  );
}

export default VendorLayout;