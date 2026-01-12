function MovieCard({ movie, onClick }) {
  return (
  <div
  onClick={onClick}
  className="bg-white shadow-md rounded-xl p-4 mb-4 cursor-pointer hover:scale-105 transition"
>
  <h3 className="text-xl font-semibold text-black">{movie.title}</h3>  // 🔴 ensure text-black
  <p className="text-yellow-500 mt-1">
    ⭐ {movie.averageRating}
    <span className="text-gray-500 text-sm ml-1">
      ({movie.totalReviews} reviews)
    </span>
  </p>
</div>

  );
}

export default MovieCard;
