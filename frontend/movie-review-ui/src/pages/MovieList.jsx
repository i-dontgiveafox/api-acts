import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import axios from "axios";
import MovieRow from "../components/MovieRow";
import MovieModal from "../components/MovieModal";
import { FaFilm, FaFire, FaSearch, FaPlay, FaFilter } from "react-icons/fa";


const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [filterType, setFilterType] = useState("All");
  const [filterGenre, setFilterGenre] = useState("All");

  // Fetch all movies on mount
  const fetchMovies = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/movies");
      setMovies(res.data);
    } catch (error) {
      console.error("Failed to fetch movies:", error);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Top Rated (5 items max)
  const topRated = [...movies]
    .filter((m) => m.rating >= 4)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  // Trending (random 5)
  const trending = [...movies].sort(() => 0.5 - Math.random()).slice(0, 5);

  // Filtered movies for Browse All
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title?.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "All" || movie.type === filterType;
    const matchesGenre = filterGenre === "All" || movie.genre === filterGenre;
    return matchesSearch && matchesType && matchesGenre;
  });

  // Unique genres for filter dropdown
  const genres = Array.from(new Set(movies.map((m) => m.genre).filter(Boolean)));

  // Decide whether to show carousels
  const showCarousels = !search && filterType === "All" && filterGenre === "All";

  return (
    <div className="bg-gray-900 min-h-screen text-white px-4 md:px-8 lg:px-12 py-6">
      {/* System Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-yellow-400 mb-10 tracking-wide drop-shadow-lg flex items-center justify-center gap-3">
        <FaFilm className="text-yellow-400 text-5xl" />
        CineVerse
      </h1>


      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row items-center justify-start gap-4 mb-10">
        <input
          type="text"
          placeholder="Search movies or TV shows..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 p-3 rounded-lg shadow-inner border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-yellow-400"
        >
          <option value="All">All Types</option>
          <option value="Movie">Movie</option>
          <option value="TV Show">TV Show</option>
        </select>
        <select
          value={filterGenre}
          onChange={(e) => setFilterGenre(e.target.value)}
          className="p-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:ring-2 focus:ring-yellow-400"
        >
          <option value="All">All Genres</option>
          {genres.map((g, i) => (
            <option key={i} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {/* Top Rated & Trending Carousels */}
      {showCarousels && topRated.length > 0 && (
        <MovieRow
          title={
            <span className="flex items-center gap-2">
              <FaPlay className="text-yellow-400" />
              Top Rated
            </span>
          }
  movies={topRated}
  onSelect={setSelectedMovie}
/>

      )}

      {showCarousels && trending.length > 0 && (
        <MovieRow
        title={
          <span className="flex items-center gap-2">
            <FaFire className="text-red-500" />
            Trending Now
          </span>
        }
  movies={trending}
  onSelect={setSelectedMovie}
/>

      )}

      {/* Browse All Grid */}
      <h2 className="text-2xl font-bold mt-12 mb-6 text-gray-200 flex items-center gap-2">
        <FaFilter className="text-yellow-400" />
        Browse All
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie, index) => {
            const rating = movie.rating ?? 0;
            const uniqueKey = movie._id || movie.id || movie.title + index;
            return (
              <div
                key={uniqueKey}
                className="relative group bg-gray-800 rounded-xl shadow-lg overflow-hidden cursor-pointer hover:scale-105 transition"
                onClick={() => setSelectedMovie(movie)}
              >
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-3">
                  <h2 className="font-bold text-lg truncate">{movie.title}</h2>
                  <div className="flex items-center mb-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <FaStar
                        key={i}
                        className={`mr-1 ${
                          i < Math.round(rating) ? "text-yellow-400" : "text-gray-500"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-300">({rating.toFixed(1)})</span>
                  </div>
                  <p className="text-gray-400 text-sm truncate">
                    {movie.latestReview || "No reviews yet."}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="col-span-full text-center text-gray-400 mt-12">No movies found.</p>
        )}
      </div>

      {/* Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onReviewSubmitted={fetchMovies}
        />
      )}
    </div>
  );
};

export default MovieList;
