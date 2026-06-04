import "../styles/Moviecard.css";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
  <Link
    to={`/movie/${movie.id}`}
    style={{ textDecoration: "none" }}
  >
    <div className="movie-card">
      <img
        src={movie.image}
        alt={movie.title}
      />

      <div className="movie-overlay">
        <h3>{movie.title}</h3>

        <p>
          🎟 ₹{movie.ticketprice}
        </p>

        <button className="book-btn">
          Book Now
        </button>
      </div>
    </div>
  </Link>
);
}