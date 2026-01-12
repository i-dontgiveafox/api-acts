import React, { useState } from "react";

const MovieRow = ({ title, movies, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Duplicate movies for infinite loop
  const duplicatedMovies = [...movies, ...movies];

  return (
    <div className="mb-14 relative">
      {/* Row title */}
      <h2 className="text-3xl font-bold mb-5 text-yellow-400 tracking-wide">
        {title}
      </h2>

      {/* Carousel wrapper */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-gray-900 z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-gray-900 z-10" />

        {/* Scrolling track */}
        <div
          className={`flex gap-6 ${
            isHovered ? "animate-none" : "animate-carousel"
          }`}
          style={{
            width: `${duplicatedMovies.length * 270}px`,
          }}
        >
          {duplicatedMovies.map((movie, index) => (
            <div
              key={`${movie._id || movie.id}-${index}`}
              className="relative min-w-[250px] cursor-pointer transition-all duration-300 ease-out hover:scale-110 hover:z-20"
              onClick={() => onSelect(movie)}
            >
              {/* Poster */}
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="h-[380px] w-full object-cover rounded-xl shadow-xl"
              />

              {/* Overlay */}
              <div className="absolute inset-0 rounded-xl bg-black/0 hover:bg-black/40 transition-all duration-300" />

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 hover:opacity-100 transition-all duration-300">
                <h3 className="text-white font-semibold text-lg truncate">
                  {movie.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animation */}
      <style>
        {`
          @keyframes carousel {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .animate-carousel {
            animation: carousel 35s linear infinite;
          }
        `}
      </style>
    </div>
  );
};

export default MovieRow;
