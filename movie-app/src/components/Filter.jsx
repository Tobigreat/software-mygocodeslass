import React from "react";
import { Form, Row, Col } from "react-bootstrap";

function Filter({
  searchTitle,
  setSearchTitle,
  minRating,
  setMinRating,
}) {
  return (
    <div className="filter-section mb-4">
      <h4>Find Your Movies</h4>

      <Row className="g-3">
        <Col md={8}>
          <Form.Group>
            <Form.Label>Search by Title</Form.Label>

            <Form.Control
              type="text"
              placeholder="Enter movie title..."
              value={searchTitle}
              onChange={(e) =>
                setSearchTitle(e.target.value)
              }
            />
          </Form.Group>
        </Col>

        <Col md={4}>
          <Form.Group>
            <Form.Label>Minimum Rating</Form.Label>

            <Form.Select
              value={minRating}
              onChange={(e) =>
                setMinRating(Number(e.target.value))
              }
            >
              <option value={0}>All Ratings</option>
              <option value={5}>5 and above</option>
              <option value={6}>6 and above</option>
              <option value={7}>7 and above</option>
              <option value={8}>8 and above</option>
              <option value={9}>9 and above</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
    </div>
  );
}

export default Filter;
