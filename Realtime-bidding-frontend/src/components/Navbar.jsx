import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">TyreAuction</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Auction</Link>
      </div>
    </nav>
  );
};

export default Navbar;