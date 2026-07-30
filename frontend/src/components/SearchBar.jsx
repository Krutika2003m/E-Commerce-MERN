import { useState } from "react";
import { Form, InputGroup, Button } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

function SearchBar({ initialValue = "", onSearch }) {
  const [term, setTerm] = useState(initialValue);

  const submit = (e) => {
    e.preventDefault();
    onSearch(term.trim());
  };

  return (
    <Form onSubmit={submit}>
      <InputGroup>
        <Form.Control
          type="search"
          placeholder="Search products..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        <Button type="submit" variant="primary">
          <FaSearch />
        </Button>
      </InputGroup>
    </Form>
  );
}

export default SearchBar;
