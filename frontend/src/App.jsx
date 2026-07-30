import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import VendorLayout from "./layouts/VendorLayout";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleBasedRoute from "./routes/RoleBasedRoute";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Cart from "./pages/Cart";
import ProductDetails from "./pages/ProductDetails";
import MyOrders from "./pages/MyOrders";
import NotFound from "./pages/NotFound";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import OrderDetails from "./pages/OrderDetails";

import AdminDashboard from "./admin/AdminDashboard";
import UserList from "./admin/UserList";
import BrandList from "./admin/BrandList";
import AddBrand from "./admin/AddBrand";
import CategoryList from "./admin/CategoryList";
import AddCategory from "./admin/AddCategory";
import AdminProductList from "./admin/ProductList";
import AdminAddProduct from "./admin/AddProduct";
import AdminOrderList from "./admin/OrderList";
import ReviewManagement from "./admin/ReviewManagement";

import VendorDashboard from "./vendor/VendorDashboard";
import VendorProducts from "./vendor/VendorProducts";
import VendorAddProduct from "./vendor/AddProduct";
import VendorEditProduct from "./vendor/EditProduct";
import VendorOrders from "./vendor/VendorOrders";

import { getProfile } from "./api/authApi";
import { loginSuccess, setLoading, logoutUser } from "./redux/authSlice";

function App() {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);

  // On first load, if a token is stored but we don't have the user yet,
  // fetch the profile so protected/role-based routes work after a refresh.
  useEffect(() => {
    const bootstrap = async () => {
      if (token && !user) {
        try {
          dispatch(setLoading(true));
          const res = await getProfile();
          dispatch(loginSuccess({ user: res.data, token }));
        } catch (err) {
          dispatch(logoutUser());
        } finally {
          dispatch(setLoading(false));
        }
      }
    };
    bootstrap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2500} />
      <Routes>
        {/* Public */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* Customer (any logged-in user) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/orders" element={<MyOrders />} />
            <Route path="/order/:id" element={<OrderDetails />} />
          </Route>
        </Route>

        {/* Admin */}
        <Route element={<RoleBasedRoute role="Admin" />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserList />} />
            <Route path="/admin/brands" element={<BrandList />} />
            <Route path="/admin/brands/add" element={<AddBrand />} />
            <Route path="/admin/brands/edit/:id" element={<AddBrand />} />
            <Route path="/admin/categories" element={<CategoryList />} />
            <Route path="/admin/categories/add" element={<AddCategory />} />
            <Route path="/admin/categories/edit/:id" element={<AddCategory />} />
            <Route path="/admin/products" element={<AdminProductList />} />
            <Route path="/admin/products/add" element={<AdminAddProduct />} />
            <Route path="/admin/products/edit/:id" element={<AdminAddProduct />} />
            <Route path="/admin/orders" element={<AdminOrderList />} />
            <Route path="/admin/reviews" element={<ReviewManagement />} />
          </Route>
        </Route>

        {/* Vendor */}
        <Route element={<RoleBasedRoute roles={["Vendor", "Admin"]} />}>
          <Route element={<VendorLayout />}>
            <Route path="/vendor/dashboard" element={<VendorDashboard />} />
            <Route path="/vendor/products" element={<VendorProducts />} />
            <Route path="/vendor/products/add" element={<VendorAddProduct />} />
            <Route path="/vendor/products/edit/:id" element={<VendorEditProduct />} />
            <Route path="/vendor/orders" element={<VendorOrders />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
