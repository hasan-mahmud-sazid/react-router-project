import { Link } from "react-router-dom";
import "./Headar.css";

const Headar = () => {
  return (
    <div className="navbar-container">
      <h2>NavBar</h2>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/user">User</Link>
        <Link to="/contact" className="contact-btn">
          Contact Us
        </Link>
      </nav>
    </div>
  );
};

export default Headar;
