import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SeatSelection.css";

const seats = [
  "A1","A2","A3","A4","A5","A6","A7","A8",
  "B1","B2","B3","B4","B5","B6","B7","B8",
  "C1","C2","C3","C4","C5","C6","C7","C8",
  "D1","D2","D3","D4","D5","D6","D7","D8"
];

export default function SeatSelection() {
  const navigate = useNavigate();

  const [selectedSeats, setSelectedSeats] =
    useState([]);

  const seatPrice = 200;

  const handleSeatClick = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(
        selectedSeats.filter(
          (s) => s !== seat
        )
      );
    } else {
      setSelectedSeats([
        ...selectedSeats,
        seat
      ]);
    }
  };

  return (
    <div className="seat-page">

      <h1>Select Your Seats</h1>

      <div className="screen"></div>

      <p className="screen-text">
        SCREEN
      </p>

      <div className="seat-grid">
        {seats.map((seat) => (
          <button
            key={seat}
            className={`seat ${
              selectedSeats.includes(seat)
                ? "selected"
                : ""
            }`}
            onClick={() =>
              handleSeatClick(seat)
            }
          >
            {seat}
          </button>
        ))}
      </div>

      <div className="summary">
        <h2>
          Seats Selected:
          {" "}
          {selectedSeats.length}
        </h2>

        <h2>
          Total:
          ₹
          {selectedSeats.length *
            seatPrice}
        </h2>

        <button
          className="pay-btn"
          onClick={() =>
            navigate("/payment")
          }
        >
          Proceed Payment
        </button>
      </div>

    </div>
  );
}