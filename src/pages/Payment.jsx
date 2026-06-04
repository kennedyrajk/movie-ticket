import { useNavigate } from "react-router-dom";
import "../styles/Payment.css";

export default function Payment() {
  const navigate = useNavigate();

  return (
    <div className="payment-page">
      <div className="payment-container">

        <h1>Payment</h1>

        <div className="summary-card">
          <h2>Booking Summary</h2>

          <p>Movie : Avengers Endgame</p>
          <p>Theatre : PVR Cinemas</p>
          <p>Seats : A1, A2</p>
          <p>Time : 7:30 PM</p>

          <h2>₹400</h2>
        </div>

        <h2>Select Payment Method</h2>

        <div className="payment-methods">

          <div className="payment-option">
            💳 Credit / Debit Card
          </div>

          <div className="payment-option">
            📱 UPI Payment
          </div>

          <div className="payment-option">
            🏦 Net Banking
          </div>

        </div>

        <button
          className="confirm-btn"
          onClick={() => navigate("/success")}
        >
          Confirm Payment
        </button>

      </div>
    </div>
  );
}