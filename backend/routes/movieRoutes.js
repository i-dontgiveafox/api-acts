const express = require("express");
const Movie = require("../models/Movie");
const Review = require("../models/Review");

const router = express.Router();

// ✅ ADD NEW MOVIE (Netflix-style fields)
router.post("/", async (req, res) => {
  const { title, posterUrl, description, releaseDate, genre, type, } = req.body;

  if (!title || !posterUrl) {
    return res.status(400).json({ message: "Title and posterUrl are required" });
  }

  try {
    const newMovie = await Movie.create({
      title,
      posterUrl,
      description,
      releaseDate,
      genre,
      type,
    });

    res.status(201).json(newMovie);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create movie" });
  }
});

// ✅ GET all movies with average rating and latest review
router.get("/", async (req, res) => {
  try {
    const movies = await Movie.find();

    // Compute average rating and latest review per movie
    const moviesWithReviews = await Promise.all(
      movies.map(async (movie) => {
        const reviews = await Review.find({ movieId: movie._id }).sort({ createdAt: 1 });

        // Average rating
        const avgRating =
          reviews.length > 0
            ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
            : 0;

        // Latest review comment
        const latestReview = reviews.length > 0 ? reviews[reviews.length - 1].comment : "";

        return {
          ...movie.toObject(),
          rating: avgRating,
          latestReview,
        };
      })
    );

    res.json(moviesWithReviews);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch movies" });
  }
});

// ✅ GET single movie by ID
router.get("/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    const reviews = await Review.find({ movieId: movie._id }).sort({ createdAt: 1 });
    const avgRating =
      reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
    const latestReview = reviews.length > 0 ? reviews[reviews.length - 1].comment : "";

    res.json({ ...movie.toObject(), rating: avgRating, latestReview });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch movie" });
  }
});

module.exports = router;
