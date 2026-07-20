import "./Home.css";

function Home() {
  return (
    <section className="home" id="home">

      <div className="overlay">

        <div className="home-content">

          <h1>
            Turning Your Dream Events
            <br />
            Into Beautiful Memories
          </h1>

          <p>
            Weddings • Birthdays • Engagements • Corporate Events •
            Baby Showers • Reception • Private Parties
          </p>

          <div className="home-buttons">

            <button className="primary-btn">
              Book Your Event
            </button>

            <button className="secondary-btn">
              Explore Events
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Home;