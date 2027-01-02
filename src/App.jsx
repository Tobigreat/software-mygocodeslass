import { Routes, Route, Link } from "react-router-dom";
import MovieDetails from "./components/MovieDetails";
import React, { useState, useEffect } from "react";
import { Container, Button, Navbar } from "react-bootstrap";

import MovieList from "./components/MovieList";
import MovieForm from "./components/MovieForm";
import Filter from "./components/Filter";

import "./App.css";

// Default movies with local images
const defaultMovies = [
  {
    id: 1,
    trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0",
    title: "Inception",
    description: "A skilled thief enters people's dreams to steal secrets.",
    posterURL: "/images/inception.jpg",
    rating: 8.8,
  },
  {
    id: 2,
    trailerURL: "https://www.youtube.com/embed/zSWdZVtXT7E",
    title: "Interstellar",
    description: "Explorers travel through space to save humanity.",
    posterURL: "/images/interstellar.jpg",
    rating: 8.6,
  },
  {
    id: 3,
    trailerURL: "https://www.youtube.com/embed/EXeTwQWrcwY",
    title: "The Dark Knight",
    description: "Batman faces the Joker in a battle for Gotham City.",
    posterURL: "/images/dark-knight.jpg",
    rating: 9.0,
  },
];

function App() {
  // State for movie collection
  const [movies, setMovies] = useState(defaultMovies);

  // State for filtering movies
  const [searchTitle, setSearchTitle] = useState("");
  const [minRating, setMinRating] = useState(0);

  // State for adding and editing movies
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  // Track when saved movies have been loaded
  const [isLoaded, setIsLoaded] = useState(false);

  // Load movies from localStorage
  useEffect(() => {
    try {
      const savedMovies = localStorage.getItem("movies");

      if (savedMovies !== null) {
        const parsedMovies = JSON.parse(savedMovies);

        if (Array.isArray(parsedMovies)) {
          setMovies(
            parsedMovies.map((movie) => {
              const original = defaultMovies.find(
                (item) => item.id === movie.id && item.title === movie.title,
              );
              return {
                ...movie,
                trailerURL: movie.trailerURL ?? original?.trailerURL ?? "",
              };
            }),
          );
        }
      }
    } catch (error) {
      console.error("Error loading movies:", error);
    }

    setIsLoaded(true);
  }, []);

  // Save movies to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("movies", JSON.stringify(movies));
      } catch (error) {
        console.error("Error saving movies:", error);
      }
    }
  }, [movies, isLoaded]);

  // Open Add Movie form
  const handleAdd = () => {
    setEditingMovie(null);
    setShowForm(true);
  };

  // Open Edit Movie form
  const handleEdit = (movie) => {
    setEditingMovie(movie);
    setShowForm(true);
  };

  // Add or update a movie
  const handleSave = (movieData) => {
    if (editingMovie) {
      // Update existing movie
      setMovies((previousMovies) =>
        previousMovies.map((movie) =>
          movie.id === editingMovie.id ? { ...movie, ...movieData } : movie,
        ),
      );
    } else {
      // Add new movie
      const newMovie = {
        id: crypto.randomUUID(),
        ...movieData,
      };

      setMovies((previousMovies) => [...previousMovies, newMovie]);
    }

    setShowForm(false);
    setEditingMovie(null);
  };

  // Delete movie
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?",
    );

    if (confirmDelete) {
      setMovies((previousMovies) =>
        previousMovies.filter((movie) => movie.id !== id),
      );
    }
  };

  // Filter movies by title and rating
  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(searchTitle.toLowerCase().trim());

    const matchesRating = movie.rating >= minRating;

    return matchesTitle && matchesRating;
  });

  return (
    <>
      {/* Navigation bar */}
      <Navbar bg="dark" variant="dark" className="py-3">
        <Container>
          <Navbar.Brand as={Link} to="/">
            <i className="bi bi-camera-reels-fill me-2"></i>
            MovieVault
          </Navbar.Brand>
        </Container>
      </Navbar>

      {isLoaded && (
        <Routes>
          <Route
            path="/movies/:id"
            element={<MovieDetails movies={movies} />}
          />
          <Route path="*" element={<MovieDetails movies={[]} />} />
          <Route
            path="/"
            element={
              <Container className="py-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div>
                    <h1>My Movie Collection</h1>
                    <p className="text-muted">
                      Discover, organize, and manage your favorite movies.
                    </p>
                  </div>

                  <Button variant="primary" onClick={handleAdd}>
                    <i className="bi bi-plus-lg me-2"></i>
                    Add Movie
                  </Button>
                </div>

                {/* Movie filters */}
                <Filter
                  searchTitle={searchTitle}
                  setSearchTitle={setSearchTitle}
                  minRating={minRating}
                  setMinRating={setMinRating}
                />

                {/* Movie count */}
                <div className="mb-3">
                  <strong>
                    Showing {filteredMovies.length} of {movies.length} movies
                  </strong>
                </div>

                {/* Movie cards */}
                <MovieList
                  movies={filteredMovies}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />

                {/* Add and edit movie form */}
                <MovieForm
                  show={showForm}
                  onHide={() => {
                    setShowForm(false);
                    setEditingMovie(null);
                  }}
                  onSave={handleSave}
                  editingMovie={editingMovie}
                />
              </Container>
            }
          />{" "}
        </Routes>
      )}
    </>
  );
}

export default App;
