import "./Reviews.css";

function Reviews() {

  const reviews = [
    {
      image: "client1.jpg",
      name: "Rahul Sharma",
      rating: "★★★★★",
      review:
        "Rossy Events made our wedding truly unforgettable. Everything was perfectly organized and beautifully decorated.",
    },
    {
      image: "client3.jpg",
      name: "Priya Nair",
      rating: "★★★★★",
      review:
        "Excellent service and friendly staff. Our birthday celebration was exactly as we imagined. Highly recommended!",
    },
    {
      image: "client2.jpg",
      name: "Arjun Kumar",
      rating: "★★★★★",
      review:
        "Professional team with amazing creativity. They managed our corporate event flawlessly from start to finish.",
    },
  ];

  return (
    <section className="reviews-section">

      <div className="reviews-header">

        <h1>What Our Clients Say</h1>

        <p>
          Customer satisfaction is our biggest achievement. Here's what
          our happy clients have to say about Rossy Events.
        </p>

      </div>

      <div className="reviews-container">

        {reviews.map((item, index) => (

          <div className="review-card" key={index}>

            <img
              src={item.image}
              alt={item.name}
            />

            <h2>{item.name}</h2>

            <h3>{item.rating}</h3>

            <p>"{item.review}"</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Reviews;