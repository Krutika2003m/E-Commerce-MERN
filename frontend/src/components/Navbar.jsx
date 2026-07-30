import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Navbar,
  Nav,
  Container,
  Form,
  FormControl,
  Button,
  Badge,
  NavDropdown,
} from "react-bootstrap";

import {
  FaShoppingCart,
  FaUserCircle,
  FaSearch,
  FaSignOutAlt,
  FaBoxOpen,
  FaHome,
  FaStore,
} from "react-icons/fa";

import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../redux/authSlice";

function CustomNavbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { token, user } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  const cartCount = cart?.length || 0;

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Connect search later
  };

  return (
    <Navbar
      bg="white"
      expand="lg"
      sticky="top"
      className="shadow-sm py-3"
    >
      <Container>

        {/* Logo */}

        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold fs-3 text-primary"
        >
          ShopEase
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar" />

        <Navbar.Collapse id="navbar">

          {/* Left Menu */}

          <Nav className="me-auto ms-4">

            <Nav.Link as={NavLink} to="/">
              <FaHome className="me-1" />
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/shop">
              <FaStore className="me-1" />
              Shop
            </Nav.Link>

          </Nav>

          {/* Search */}

          <Form
            className="d-flex mx-auto my-3 my-lg-0"
            style={{ width: "350px" }}
            onSubmit={handleSearch}
          >
            <FormControl
              type="search"
              placeholder="Search products..."
              className="me-2"
            />

            <Button variant="primary">
              <FaSearch />
            </Button>

          </Form>

          {/* Right Menu */}

          <Nav className="align-items-center">

            {/* Cart */}

            <Nav.Link
              as={NavLink}
              to="/cart"
              className="position-relative me-3"
            >
              <FaShoppingCart size={22} />

              {cartCount > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>

            {!token ? (
              <>
                <Button
                  as={Link}
                  to="/login"
                  variant="outline-primary"
                  className="me-2"
                >
                  Login
                </Button>

                <Button
                  as={Link}
                  to="/register"
                  variant="primary"
                >
                  Register
                </Button>
              </>
            ) : (
              <NavDropdown
                align="end"
                title={
                  <>
                    <FaUserCircle className="me-1" />
                    {user?.name || "Account"}
                  </>
                }
              >

                <NavDropdown.Item as={Link} to="/profile">
                  <FaUserCircle className="me-2" />
                  My Profile
                </NavDropdown.Item>

                <NavDropdown.Item as={Link} to="/orders">
                  <FaBoxOpen className="me-2" />
                  My Orders
                </NavDropdown.Item>

                <NavDropdown.Divider />

                <NavDropdown.Item onClick={handleLogout}>
                  <FaSignOutAlt className="me-2 text-danger" />
                  Logout
                </NavDropdown.Item>

              </NavDropdown>
            )}

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default CustomNavbar;