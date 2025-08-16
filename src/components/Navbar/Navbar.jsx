import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Blur Teknoloji</div>
      <ul className="navbar-links">
        <li><Link to="/">Ana Sayfa</Link></li>
        <li><Link to="/enterprises">Enterprices</Link></li>
      </ul>
    </nav>
  );
}
