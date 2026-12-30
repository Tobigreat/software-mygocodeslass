import React from "react";
import { Card, Button, Badge } from "react-bootstrap";

function MovieCard({ movie, onEdit, onDelete }) {
  return (
    <Card className="movie-card h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={movie.posterURL}
        alt={movie.title}
        className="movie-poster"
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.title}</Card.Title>

        <Badge bg="warning" text="dark" className="mb-3">
          <i className="bi bi-star-fill"></i>{" "}
          {movie.rating}/10
        </Badge>

        <Card.Text className="flex-grow-1">
          {movie.description}
        </Card.Text>

        <div className="d-flex gap-2 mt-auto">
          <Button
            variant="outline-primary"
            className="w-50"
            onClick={() => onEdit(movie)}
          >
            Edit
          </Button>

          <Button
            variant="outline-danger"
            className="w-50"
            onClick={() => onDelete(movie.id)}
          >
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
