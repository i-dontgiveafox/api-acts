import React, { useState, useEffect } from "react";
import { FaStar } from "react-icons/fa";
import axios from "axios";

const MovieModal = ({ movie, onClose, onReviewSubmitted }) => {
  const [rating, setRating] = useState(movie.rating ?? 0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  // Fetch reviews when modal opens
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/reviews/${movie._id}`);
        setReviews(res.data);
      } catch (err) {
        console.error("Failed to fetch reviews:", err);
      }
    };
    fetchReviews();
  }, [movie._id]);

  const handleSubmit = async () => {
    if (!reviewText.trim()) return alert("Please write a review first.");
    setSubmitting(true);

    try {
      const movieId = movie._id;

      await axios.post(`http://localhost:5000/api/reviews/${movieId}`, {
        rating,
        comment: reviewText,
      });

      // Refresh reviews
      const updatedRes = await axios.get(`http://localhost:5000/api/reviews/${movieId}`);
      setReviews(updatedRes.data);

      // Update average rating
      const avgRating =
        updatedRes.data.length > 0
          ? updatedRes.data.reduce((sum, r) => sum + r.rating, 0) / updatedRes.data.length
          : 0;
      setRating(avgRating);

      if (onReviewSubmitted) onReviewSubmitted();

      setReviewText("");
    } catch (err) {
      console.error("Failed to submit review:", err);
      alert("Failed to submit review. Check console for details.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-900 text-white rounded-2xl w-full max-w-5xl p-6 relative shadow-2xl flex flex-col md:flex-row gap-6 animate-fadeIn">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-300 hover:text-white text-3xl font-bold"
        >
          &times;
        </button>

        {/* Poster */}
        <div className="flex-shrink-0 relative group">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className="w-full md:w-64 h-auto object-cover rounded-lg shadow-lg group-hover:scale-105 transform transition-transform duration-300"
          />
          {/* Rating Badge */}
          <div className="absolute top-2 left-2 bg-yellow-400 text-gray-900 font-bold px-2 py-1 rounded-md text-sm flex items-center shadow-md">
            <FaStar className="mr-1" />
            {rating.toFixed(1)}
          </div>
        </div>

        {/* Details & Reviews */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">{movie.title}</h2>
            <p className="text-gray-300 mb-4">{movie.description ?? "No description available."}</p>

            {/* Interactive Stars for new review */}
            <div className="flex items-center mb-4">
              {Array.from({ length: 5 }, (_, index) => (
                <FaStar
                  key={index}
                  className={`mr-1 cursor-pointer transition-colors duration-200 ${
                    (hover || rating) > index ? "text-yellow-400" : "text-gray-700"
                  }`}
                  onClick={() => setRating(index + 1)}
                  onMouseEnter={() => setHover(index + 1)}
                  onMouseLeave={() => setHover(0)}
                />
              ))}
              <span className="ml-2 text-gray-400">({rating.toFixed(1)})</span>
            </div>

            {/* Reviews List */}
            <h3 className="text-lg font-semibold mb-2">Reviews:</h3>
            <div className="max-h-60 overflow-y-auto mb-4 border-t border-b border-gray-700 p-2 space-y-2">
              {reviews.length > 0 ? (
                reviews.map((r, i) => (
                  <div
                    key={i}
                    className="p-2 bg-gray-800 rounded-md border border-gray-700"
                  >
                    <p className="text-sm">{r.comment}</p>
                    <p className="text-xs text-yellow-400 font-semibold">
                      {r.rating} ⭐ — Anonymous
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-400">No reviews yet.</p>
              )}
            </div>
          </div>

          {/* Submit New Review */}
          <textarea
            className="w-full border border-gray-700 rounded-lg p-3 mb-2 focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-gray-800 text-white"
            placeholder="Write your review..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            rows={3}
          />

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className={`w-full md:w-1/3 bg-yellow-400 text-black py-2 px-6 rounded-lg hover:bg-yellow-500 transition-colors ${
              submitting ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
