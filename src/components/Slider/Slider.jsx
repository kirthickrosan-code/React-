import { useState } from "react";
import "./Slider.css";

function Slider() {
  const events = [
    {
      image: "birthday.png",
      title: "Birthday Party",
    },
    {
      image: "wedding.png",
      title: "Wedding",
    },
    {
      image: "engagement.jpg",
      title: "Engagement",
    },
    {
      image: "corporate.png",
      title: "Corporate Event",
    },
    {
      image: "reception.jpg",
      title: "Reception",
    },
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % events.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + events.length) % events.length);
  };

  const left = (current - 1 + events.length) % events.length;
  const right = (current + 1) % events.length;

  return (
    <section className="slider-section">

      <h1 className="slider-heading">EVENT APP</h1>

      <div className="slider-container">

        <button className="slider-btn" onClick={prevSlide}>
          ❮
        </button>

        <div className="slider-cards">

          <div className="card side-card">
            <img src={events[left].image} alt={events[left].title} />
          </div>

          <div className="card active-card">
            <img src={events[current].image} alt={events[current].title} />
            <h2>{events[current].title}</h2>
          </div>

          <div className="card side-card">
            <img src={events[right].image} alt={events[right].title} />
          </div>

        </div>

        <button className="slider-btn" onClick={nextSlide}>
          ❯
        </button>

      </div>

    </section>
  );
}

export default Slider;