import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import axios from "axios";
import MovieRow from "../components/MovieRow";
import MovieModal from "../components/MovieModal";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Fetch movies from backend
  const fetchMovies = async () => {
    try {
      console.log("Fetching movies...");
      const res = await axios.get("http://localhost:5000/api/movies");
      console.log("Movies fetched:", res.data);
      setMovies(res.data);
    } catch (err) {
      console.error("Failed to fetch movies:", err);
    }
  };

  useEffect(() => {
    fetchMovies(); // initial load
  }, []);

  return (
    <div className="p-6 bg-gray-900 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {movies.map((movie) => (
          <div
            key={movie._id}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-300"
            onClick={() => setSelectedMovie(movie)}
          >
            {/* Poster */}
            <div className="relative">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-96 object-cover"
              />
              {/* Rating Badge */}
              <div className="absolute top-2 left-2 bg-yellow-400 text-gray-900 font-bold px-2 py-1 rounded-md text-sm flex items-center">
                <FaStar className="mr-1" />
                {(movie.rating ?? 0).toFixed(1)}
              </div>
            </div>

            {/* Movie Info */}
            <div className="p-4">
              <h3 className="text-white text-xl font-semibold mb-2">
                {movie.title}
              </h3>

              <p className="text-gray-300 text-sm h-16 overflow-hidden">
                {movie.latestReview ?? "No reviews yet."}
              </p>

              <button
                className="mt-4 w-full bg-yellow-500 text-gray-900 font-semibold py-2 rounded-lg hover:bg-yellow-400 transition-colors"
                onClick={() => setSelectedMovie(movie)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Movie Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onReviewSubmitted={fetchMovies} // triggers live update
        />
      )}
    </div>
  );
};

export default MovieList;
