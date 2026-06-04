import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import HeroSlider from "../components/Slider";
import MovieRow from "../components/MovieRow";
import moviesData from "../data/product.json";

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies(moviesData);
  }, []);

  return (
    <>
      <Navbar />
      <HeroSlider />

      <MovieRow title="🔥 Now Showing" movies={movies.slice(0, 10)} />
      <MovieRow title="⭐ Popular Movies" movies={movies.slice(10, 20)} />
      <MovieRow title="🎬 Recommended" movies={movies.slice(20, 30)} />
    </>
  );
}