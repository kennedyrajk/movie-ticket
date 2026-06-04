import { Link } from "react-router-dom";
import "../styles/Success.css";

export default function Success() {
  return (
    <div className="success-page">

      <div className="ticket-card">

        <h1>🎉 Booking Successful</h1>

        <p>
          Your ticket has been confirmed.
        </p>

        <hr />

        <p>Movie: Avengers Endgame</p>
        <p>Seats: A1, A2</p>
        <p>Show Time: 7:30 PM</p>

        <Link to="/">
          <button className="home-btn">
            Back Home
          </button>
        </Link>

      </div>

    </div>
  );
}