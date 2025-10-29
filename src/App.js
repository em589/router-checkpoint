import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieList from "./MovieList";
import MovieDescription from "./MovieDescription";
import moviesData from "./moviesData";
import Filter from "./Filter";
import "./App.css"; // 👈 style ajouté

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      movie.rating >= filterRate
  );

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1 className="app-title">🎬 My Movie App</h1>
                <Filter
                  setFilterTitle={setFilterTitle}
                  setFilterRate={setFilterRate}
                />
                <MovieList movies={filteredMovies} />
              </>
            }
          />
          <Route path="/movie/:id" element={<MovieDescription />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
