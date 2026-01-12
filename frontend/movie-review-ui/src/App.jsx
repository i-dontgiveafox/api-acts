import { useState } from "react";
import MovieList from "./pages/MovieList";
import MovieDetails from "./pages/MovieDetails";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  return (
    <>
      {selectedMovie ? (
        <MovieDetails
          movie={selectedMovie}
          onBack={() => setSelectedMovie(null)}
        />
      ) : (
        <MovieList onSelectMovie={setSelectedMovie} />
      )}
    </>
  );
}

export default App;
