import { useParams, useNavigate } from "react-router-dom";
import movies from "../data/product.json";
import "../styles/MovieDetails.css";

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find(
    (m) => String(m.id) === String(id)
  );

  if (!movie) {
    return <h1>Movie Not Found</h1>;
  }

  return (
    <div className="movie-details">
      <div className="movie-container">

        <img
          src={movie.image}
          alt={movie.title}
          onError={(e) => {
            e.target.src =
              "https://picsum.photos/400/600";
          }}
          className="movie-poster"
        />

        <div className="movie-info">

          <h1 className="movie-title">
            {movie.title}
          </h1>

          <p className="movie-desc">
            {movie.description}
          </p>

          <p>
            <strong>Director:</strong>{" "}
            {movie.director}
          </p>

          <p>
            <strong>Release Date:</strong>{" "}
            {movie.releasedate}
          </p>

          <p>
            <strong>Ticket Price:</strong>{" "}
            ₹{movie.ticketprice}
          </p>

          <button
            className="book-ticket-btn"
            onClick={() =>
              navigate(`/booking/${movie.id}`)
            }
          >
            Book Ticket
          </button>

        </div>

      </div>
    </div>
  );
}