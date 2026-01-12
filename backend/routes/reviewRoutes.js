const express = require("express");
const Review = require("../models/Review");
const Movie = require("../models/Movie");

const router = express.Router();

// ✅ ADD REVIEW with average rating update
router.post("/:movieId", async (req, res) => {
  const { movieId } = req.params;
  const { rating, comment } = req.body;

  try {
    // Check if movie exists
    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    // Create new review
    const review = await Review.create({
      movieId,
      rating,
      comment,
    });

    // Recalculate average rating
    const reviews = await Review.find({ movieId });
    const avgRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    // Update movie rating
    movie.rating = avgRating;
    await movie.save();

    // Return both review and updated average
    res.status(201).json({ review, averageRating: avgRating });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ GET REVIEWS for a movie
router.get("/:movieId", async (req, res) => {
  const { movieId } = req.params;

  try {
    const reviews = await Review.find({ movieId });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
