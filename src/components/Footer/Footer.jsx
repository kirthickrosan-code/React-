import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-box">

          <h2>Rossy Events</h2>

          <p>
            We create unforgettable weddings, birthdays,
            corporate events, receptions, and special celebrations
            with creativity and professionalism.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-box">

          <h2>Quick Links</h2>

          <ul>

            <li><a href="#home">Home</a></li>

            <li><a href="#events">Events</a></li>

            <li><a href="#venues">Venues</a></li>

            <li><a href="#about">About</a></li>

            <li><a href="#contact">Contact</a></li>

          </ul>

        </div>

        {/* Services */}

        <div className="footer-box">

          <h2>Our Services</h2>

          <ul>

            <li>Wedding Planning</li>

            <li>Birthday Party</li>

            <li>Corporate Events</li>

            <li>Reception</li>

            <li>Private Parties</li>

          </ul>

        </div>

        {/* Contact */}

        <div className="footer-box">

          <h2>Contact Info</h2>

          <p>📍 Chennai, Tamil Nadu</p>

          <p>📞 +91 98765 43210</p>

          <p>📧 rossyevents@gmail.com</p>

          <div className="social-icons">

            <a href="#">🌐</a>

            <a href="#">📘</a>

            <a href="#">📸</a>

            <a href="#">▶️</a>

          </div>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>
          © 2026 Rossy Events. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;