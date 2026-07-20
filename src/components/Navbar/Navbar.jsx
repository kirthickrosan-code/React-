import "./Navbar.css";

function Navbar() {
  return (
    <nav className="sidebar">

      {/* Logo */}
      <div className="logo-section">
        <img
          src="/images/logo.png"
          alt="Rossy Events"
          className="logo"
        />

        <h2 className="logo-name">
          Rossy Events
        </h2>
      </div>

      {/* Navigation */}

      <ul className="nav-links">

        <li>
          <a href="#home">
            🏠 Home
          </a>
        </li>

        <li>
          <a href="#slider">
            🎉 Event Slider
          </a>
        </li>

        <li>
          <a href="#why">
            ⭐ Why Choose Us
          </a>
        </li>

        <li>
          <a href="#events">
            🎊 Events
          </a>
        </li>

        <li>
          <a href="#venues">
            🏛 Venues
          </a>
        </li>

        <li>
          <a href="#about">
            👤 About
          </a>
        </li>

        <li>
          <a href="#reviews">
            💬 Reviews
          </a>
        </li>

        <li>
          <a href="#contact">
            📞 Contact
          </a>
        </li>

      </ul>

      {/* Bottom Button */}

    </nav>
  );
}

export default Navbar;