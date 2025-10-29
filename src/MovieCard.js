import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`} className="card-link">
        <img src={movie.posterURL} alt={movie.title} className="movie-image" />
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-rating">⭐ {movie.rating}</p>
      </Link>
    </div>
  );
};

export default MovieCard;
