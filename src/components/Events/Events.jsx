import "./Events.css";

function Events() {

  const events = [
    {
      image: "wedding.png",
      title: "Wedding",
      description:
        "Beautiful wedding planning with premium decorations, catering, photography, and entertainment.",
      price: "Starting From ₹50,000",
    },
    {
      image: "birthday.png",
      title: "Birthday Party",
      description:
        "Celebrate birthdays with customized themes, balloons, cakes, games, and entertainment.",
      price: "Starting From ₹10,000",
    },
    {
      image: "engagement.jpg",
      title: "Engagement",
      description:
        "Elegant engagement ceremonies with stylish stage decorations and memorable moments.",
      price: "Starting From ₹30,000",
    },
    {
      image: "corporate.png",
      title: "Corporate Event",
      description:
        "Professional conferences, meetings, product launches, and corporate celebrations.",
      price: "Starting From ₹40,000",
    },
    {
      image: "reception.jpg",
      title: "Reception",
      description:
        "Grand reception planning with luxury decoration, catering, and entertainment.",
      price: "Starting From ₹35,000",
    },
    {
      image: "baby.jpg",
      title: "Baby Shower",
      description:
        "Celebrate your baby's arrival with beautiful decorations and memorable moments.",
      price: "Starting From ₹15,000",
    },
  ];

  return (
    <section className="events-section">

      <div className="events-header">

        <h1>Our Events</h1>

        <p>
          We specialize in planning all kinds of celebrations with
          creativity, elegance, and unforgettable experiences.
        </p>

      </div>

      <div className="events-container">

        {events.map((event, index) => (

          <div className="event-card" key={index}>

            <img
              src={event.image}
              alt={event.title}
            />

            <div className="event-content">

              <h2>{event.title}</h2>

              <p>{event.description}</p>

              <div className="event-footer">

                <span>{event.price}</span>

                <button>
                  Book Now
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Events;