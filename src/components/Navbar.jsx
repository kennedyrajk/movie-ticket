import { Dropdown, Avatar } from "antd";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const items = [
  {
    key: "1",
    label: <Link to="/profile">View Profile</Link>,
  },
  {
    key: "2",
    label: <Link to="/login">Login</Link>,
  },
  {
    key: "3",
    label: <Link to="/signup">Signup</Link>,
  },
];

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">Movies Bot</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
        
      </div>

      <Dropdown menu={{ items }} placement="bottomRight">
        <Avatar
          size={40}
          src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
          className="profile-avatar"
          style={{ cursor: "pointer" }}
        />
      </Dropdown>
    </div>
  );
}

export default Navbar;