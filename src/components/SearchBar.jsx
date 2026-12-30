import React from "react";
import { Form, Row, Col } from "react-bootstrap";

function SearchBar({
  searchTerm,
  onSearchChange,
  sortOrder,
  onSortChange,
}) {

  return (
    <Row className="mb-4 g-3">

      <Col xs={12} md={8}>

        <Form.Control
          type="search"
          aria-label="Search contacts"
          placeholder="Search contacts by full name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />

      </Col>

      <Col xs={12} md={4}>

        <Form.Select
          aria-label="Sort contacts"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="asc">
            Name: A - Z
          </option>

          <option value="desc">
            Name: Z - A
          </option>

        </Form.Select>

      </Col>

    </Row>
  );
}

export default SearchBar;