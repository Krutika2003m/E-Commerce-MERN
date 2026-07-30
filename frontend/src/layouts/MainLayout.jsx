import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <>
      <Navbar />

      <main className="container-fluid py-4 bg-light min-vh-100">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;