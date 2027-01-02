import React from "react";
import { Link, useParams } from "react-router-dom";
import { embedURL } from "../trailer";

export default function MovieDetails({ movies }) {
  const { id } = useParams();
  const movie = movies.find((item) => String(item.id) === id);
  const trailer = embedURL(movie?.trailerURL);
  return (
    <main className="container py-4" style={{ maxWidth: 960 }}>
      <Link to="/" className="btn btn-outline-secondary mb-4">
        ← Back to home
      </Link>
      {movie ? (
        <>
          <h1>
            {movie.title}{" "}
            <span className="badge bg-warning text-dark fs-6 align-middle">
              ★ {movie.rating}/10
            </span>
          </h1>
          <p className="lead">{movie.description}</p>
          <h2 className="h5">Trailer</h2>
          {trailer ? (
            <>
              <div className="ratio ratio-16x9 rounded-4 overflow-hidden bg-dark">
                <iframe
                  src={trailer}
                  title={movie.title + " trailer"}
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <a
                className="d-inline-block mt-3"
                href={trailer.replace("embed/", "watch?v=")}
                target="_blank"
                rel="noreferrer"
              >
                Watch on YouTube ↗
              </a>
            </>
          ) : (
            <p>Use Edit on the home page to add a YouTube trailer.</p>
          )}
        </>
      ) : (
        <h1>Movie not found</h1>
      )}
    </main>
  );
}
