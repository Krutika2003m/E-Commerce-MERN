import { Link } from "react-router-dom";
import { Container, Button } from "react-bootstrap";

function NotFound() {
  return (
    <Container className="text-center py-5">
      <h1 className="display-1 fw-bold text-primary">404</h1>
      <h4 className="mb-3">Page Not Found</h4>
      <p className="text-muted mb-4">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Button as={Link} to="/" variant="primary">
        Back to Home
      </Button>
    </Container>
  );
}

export default NotFound;
