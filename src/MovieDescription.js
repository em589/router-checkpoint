import React from "react";
import { useParams, Link } from "react-router-dom";
import moviesData from "./moviesData";
import "./App.css";

function MovieDescription() {
  const { id } = useParams();
  const movie = moviesData.find((m) => m.id === Number(id));

  if (!movie) return <h2>Movie not found</h2>;

  return (
    <div className="description-container">
      <h1 className="desc-title">{movie.title}</h1>
      <p className="desc-text">{movie.description}</p>

      <div className="trailer-container">
        <iframe
          width="560"
          height="315"
          src={movie.trailerLink}
          title={movie.title}
          allowFullScreen
        ></iframe>
      </div>

      <Link to="/" className="back-btn">
        ⬅ Back to Home
      </Link>
    </div>
  );
}

export default MovieDescription;
