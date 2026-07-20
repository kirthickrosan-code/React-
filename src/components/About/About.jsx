import "./About.css";

function About() {
  return (
    <section className="about-section">

      <div className="about-container">

        {/* Left Side */}

        <div className="about-image">

          <img
            src="about.jpg"
            alt="Rossy Events"
          />

        </div>

        {/* Right Side */}

        <div className="about-content">

          <h1>About Rossy Events</h1>

          <p>
            Rossy Events is a professional event management company dedicated
            to creating unforgettable experiences for every celebration.
            From weddings and birthdays to corporate events and private
            parties, we transform your ideas into memorable moments with
            creativity, passion, and perfection.
          </p>

          <p>
            Our experienced team handles every detail including venue
            selection, decoration, catering, entertainment, photography,
            and event coordination, ensuring a stress-free experience
            for our clients.
          </p>

          <div className="about-stats">

            <div className="stat-box">
              <h2>500+</h2>
              <span>Events Completed</span>
            </div>

            <div className="stat-box">
              <h2>300+</h2>
              <span>Happy Clients</span>
            </div>

            <div className="stat-box">
              <h2>8+</h2>
              <span>Years Experience</span>
            </div>

            <div className="stat-box">
              <h2>50+</h2>
              <span>Expert Team</span>
            </div>

          </div>

          <button className="about-btn">
            Learn More
          </button>

        </div>

      </div>

    </section>
  );
}

export default About;