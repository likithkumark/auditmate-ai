import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>AuditMate AI</h2>
      </div>


      <ul className="nav-links">

        <li>
          <a href="#features">
            Features
          </a>
        </li>

        <li>
          <a href="#how-it-works">
            How It Works
          </a>
        </li>

        <li>
          <Link to="/dashboard">
            Dashboard
          </Link>
        </li>

        <li>
          <a href="#contact">
            Contact
          </a>
        </li>

      </ul>


      <Link to="/dashboard">
        <button className="demo-btn">
          Try Demo
        </button>
      </Link>


    </nav>
  );
}

export default Navbar;