import React from "react";
import { Row, Col, Alert } from "react-bootstrap";
import MovieCard from "./MovieCard";

function MovieList({ movies, onEdit, onDelete }) {
  if (movies.length === 0) {
    return (
      <Alert variant="info" className="text-center">
        No movies found. Try another search or add a movie.
      </Alert>
    );
  }

  return (
    <Row>
      {movies.map((movie) => (
        <Col
          key={movie.id}
          xs={12}
          sm={6}
          md={4}
          lg={3}
          className="mb-4"
        >
          <MovieCard
            movie={movie}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </Col>
      ))}
    </Row>
  );
}

export default MovieList;
