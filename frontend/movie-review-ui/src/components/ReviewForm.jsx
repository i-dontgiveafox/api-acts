import { useState } from "react";
import API from "../services/api";

function ReviewForm({ movieId, onReviewAdded }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const submitReview = async () => {
    if (!comment) return;

    await API.post(`/reviews/${movieId}`, {
      rating,
      comment,
    });

    setComment("");
    onReviewAdded();
  };

  return (
    <div className="mt-6">
      <h4 className="font-semibold mb-2">Add Review</h4>

      <select
        className="border rounded p-2 w-full mb-2"
        value={rating}
        onChange={e => setRating(e.target.value)}
      >
        {[1,2,3,4,5].map(n => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>

      <textarea
        className="border rounded p-2 w-full mb-2"
        rows="3"
        placeholder="Write your review..."
        value={comment}
        onChange={e => setComment(e.target.value)}
      />

      <button
        onClick={submitReview}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Submit Review
      </button>
    </div>
  );
}


export default ReviewForm;
