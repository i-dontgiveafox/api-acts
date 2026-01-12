const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    posterUrl: { type: String, required: true },
    description: { type: String },    
    releaseDate: { type: Date },         
    genre: { type: String },  
    rating: { type: Number, default: 0 }, 

    type: {
      type: String,
      enum: ["Movie", "TV Show"],
      default: "Movie",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);
