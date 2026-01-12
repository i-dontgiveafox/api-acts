const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const movieRoutes = require("./routes/movieRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use("/api/movies", movieRoutes);
app.use("/api/reviews", reviewRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/movie_review")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.get("/", (req, res) => {
  res.send("Movie Review API is running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});


