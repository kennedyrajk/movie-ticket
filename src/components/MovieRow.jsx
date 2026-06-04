import MovieCard from "./MovieCard";

function MovieRow({ title, movies }) {
  return (
    <div style={{ padding: "20px 40px" }}>
      <h2 style={{ color: "white", marginBottom: "20px" }}>
        {title}
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          overflowX: "auto",
          paddingBottom: "10px",
        }}
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieRow;