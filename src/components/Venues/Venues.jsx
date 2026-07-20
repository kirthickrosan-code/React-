import "./Venues.css";

function Venues() {

  const venues = [
    {
      image: "royal.jpg",
      name: "Royal Grand Hall",
      location: "Chennai",
      capacity: "500 Guests",
      price: "₹75,000 / Day",
    },
    {
      image: "green.jpg",
      name: "Green Garden Resort",
      location: "Coimbatore",
      capacity: "800 Guests",
      price: "₹1,20,000 / Day",
    },
    {
      image: "grant.jpg",
      name: "Luxury Palace",
      location: "Madurai",
      capacity: "1000 Guests",
      price: "₹1,50,000 / Day",
    },
    {
      image: "ocean.jpg",
      name: "Beach View Resort",
      location: "Pondicherry",
      capacity: "350 Guests",
      price: "₹90,000 / Day",
    },
    {
      image: "elite.jpg",
      name: "Elite Convention Center",
      location: "Salem",
      capacity: "700 Guests",
      price: "₹95,000 / Day",
    },
    {
      image: "sky.jpg",
      name: "Skyline Banquet Hall",
      location: "Bangalore",
      capacity: "600 Guests",
      price: "₹85,000 / Day",
    },
  ];

  return (
    <section className="venues-section">

      <div className="venues-header">

        <h1>Popular Venues</h1>

        <p>
          Discover our carefully selected premium venues for weddings,
          receptions, birthday celebrations, corporate events,
          and unforgettable special occasions.
        </p>

      </div>

      <div className="venues-container">

        {venues.map((venue, index) => (

          <div className="venue-card" key={index}>

            <img
              src={venue.image}
              alt={venue.name}
            />

            <div className="venue-content">

              <h2>{venue.name}</h2>

              <p>
                📍 <strong>Location:</strong> {venue.location}
              </p>

              <p>
                👥 <strong>Capacity:</strong> {venue.capacity}
              </p>

              <h3>{venue.price}</h3>

              <button>
                View Details
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Venues;