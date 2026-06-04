import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "../styles/Booking.css";

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const theaters = [
    {
      name: "PVR Cinemas",
      location: "Chennai",
      timings: ["10:00 AM", "1:30 PM", "6:00 PM"],
    },
    {
      name: "INOX",
      location: "Bangalore",
      timings: ["11:00 AM", "2:30 PM", "7:00 PM"],
    },
    {
      name: "AGS Cinemas",
      location: "Madurai",
      timings: ["9:00 AM", "12:00 PM", "8:00 PM"],
    },
  ];

  return (
    <div className="booking-container">
      <h1 className="booking-title">
        Select Theatre & Show Time
      </h1>

      <div className="theatre-grid">
        {theaters.map((theater, index) => (
          <div
            key={index}
            className="theatre-card"
          >
            <h2 className="theatre-name">
              {theater.name}
            </h2>

            <p className="theatre-location">
              📍 {theater.location}
            </p>

            <div className="show-times">
              {theater.timings.map((time) => (
                <button
                  key={time}
                  className="time-btn"
                  onClick={() =>
                    navigate(`/seats/${id}`)
                  }
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}   