import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MovieDetails from "./pages/MovieDetails";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Login from "./pages/login";
import Profile from "./pages/Profile";
import Booking from "./pages/Booking";
import SeatSelection from "./pages/SeatSelection";
import Payment from "./pages/Payment";
import Success from "./pages/Success";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/booking/:id" element={<Booking />}/>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route
  path="/seats/:id"
  element={<SeatSelection />}
/>
<Route
  path="/payment"
  element={<Payment />}
/>

<Route
  path="/success"
  element={<Success />}
/>
      </Routes>
    </Router>
  );
}

export default App;