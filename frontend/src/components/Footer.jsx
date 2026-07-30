import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-5">
      <div className="container py-5">
        <div className="row">

          {/* Company */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h4 className="fw-bold text-warning">ShopEase</h4>

            <p className="mt-3">
              ShopEase is your trusted online shopping destination.
              Discover quality products at affordable prices with secure
              payment and fast delivery.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="list-unstyled">

              <li className="mb-2">
                <Link className="text-white text-decoration-none" to="/">
                  Home
                </Link>
              </li>

              <li className="mb-2">
                <Link className="text-white text-decoration-none" to="/shop">
                  Shop
                </Link>
              </li>

              <li className="mb-2">
                <Link className="text-white text-decoration-none" to="/cart">
                  Cart
                </Link>
              </li>

              <li className="mb-2">
                <Link className="text-white text-decoration-none" to="/orders">
                  My Orders
                </Link>
              </li>

            </ul>
          </div>

          {/* Customer Support */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="fw-bold mb-3">Customer Support</h5>

            <ul className="list-unstyled">

              <li className="mb-2">
                <Link className="text-white text-decoration-none" to="#">
                  Privacy Policy
                </Link>
              </li>

              <li className="mb-2">
                <Link className="text-white text-decoration-none" to="#">
                  Terms & Conditions
                </Link>
              </li>

              <li className="mb-2">
                <Link className="text-white text-decoration-none" to="#">
                  Return Policy
                </Link>
              </li>

              <li className="mb-2">
                <Link className="text-white text-decoration-none" to="#">
                  Help Center
                </Link>
              </li>

            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5 className="fw-bold mb-3">Contact Us</h5>

            <p>
              <FaMapMarkerAlt className="me-2 text-warning" />
              Pune, Maharashtra, India
            </p>

            <p>
              <FaPhoneAlt className="me-2 text-warning" />
              +91 9876543210
            </p>

            <p>
              <FaEnvelope className="me-2 text-warning" />
              support@shopease.com
            </p>

            <div className="mt-4 d-flex gap-3">

              <a href="#" className="text-white fs-5">
                <FaFacebookF />
              </a>

              <a href="#" className="text-white fs-5">
                <FaInstagram />
              </a>

              <a href="#" className="text-white fs-5">
                <FaLinkedinIn />
              </a>

              <a href="#" className="text-white fs-5">
                <FaTwitter />
              </a>

            </div>

          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">

          <p className="mb-0">
            © {new Date().getFullYear()} ShopEase. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;