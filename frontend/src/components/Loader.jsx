import { Spinner } from "react-bootstrap";

function Loader({ small = false }) {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: small ? "80px" : "300px" }}
    >
      <Spinner animation="border" variant="primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
}

export default Loader;
