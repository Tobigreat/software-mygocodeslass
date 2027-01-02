import { embedURL } from "../trailer";
import React, { useState, useEffect } from "react";
import { Form, Button, Modal } from "react-bootstrap";

function MovieForm({ show, onHide, onSave, editingMovie }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [trailer, setTrailer] = useState("");
  const [rating, setRating] = useState(5);

  useEffect(() => {
    setTrailer(editingMovie?.trailerURL || "");
    if (editingMovie) {
      setTitle(editingMovie.title);
      setDescription(editingMovie.description);
      setPosterURL(editingMovie.posterURL);
      setRating(editingMovie.rating);
    } else {
      setTitle("");
      setDescription("");
      setPosterURL("");
      setRating(5);
    }
  }, [editingMovie, show]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a movie title.");
      return;
    }

    if (
      !Number.isFinite(Number(rating)) ||
      Number(rating) < 0 ||
      Number(rating) > 10
    ) {
      alert("Rating must be between 0 and 10.");
      return;
    }

    const trailerURL = embedURL(trailer);
    if (!trailerURL)
      return alert("Enter a YouTube watch, share or embed link.");
    const movieData = {
      trailerURL,
      title: title.trim(),
      description: description.trim(),
      posterURL:
        posterURL.trim() || "https://placehold.co/400x600?text=Movie+Poster",
      rating: Number(rating),
    };

    onSave(movieData);
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {editingMovie ? "Edit Movie" : "Add New Movie"}
        </Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Movie Title</Form.Label>
            <Form.Control
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter movie title"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter movie description"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Poster Image URL</Form.Label>
            <Form.Control
              type="text"
              value={posterURL}
              onChange={(e) => setPosterURL(e.target.value)}
              placeholder="https://example.com/poster.jpg"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>YouTube trailer</Form.Label>
            <Form.Control
              required
              type="url"
              placeholder="https://www.youtube.com/embed/YoHD9XEInc0"
              value={trailer}
              onChange={(e) => setTrailer(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Rating (0 - 10)</Form.Label>
            <Form.Control
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide}>
            Cancel
          </Button>

          <Button variant="primary" type="submit">
            {editingMovie ? "Save Changes" : "Add Movie"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default MovieForm;
