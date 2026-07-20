import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Slider from "./components/Slider/Slider";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Events from "./components/Events/Events";
import Venues from "./components/Venues/Venues";
import About from "./components/About/About";
import Reviews from "./components/Reviews/Reviews";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="app">

      {/* Left Sidebar */}
      <Navbar />

      {/* Main Content */}
      <main className="main-content">

        {/* Home */}
        <section id="home">
          <Home />
        </section>

        {/* Slider */}
        <section id="slider">
          <Slider />
        </section>

        {/* Why Choose Us */}
        <section id="why">
          <WhyChooseUs />
        </section>

        {/* Events */}
        <section id="events">
          <Events />
        </section>

        {/* Venues */}
        <section id="venues">
          <Venues />
        </section>

        {/* About */}
        <section id="about">
          <About />
        </section>

        {/* Reviews */}
        <section id="reviews">
          <Reviews />
        </section>

        {/* Contact */}
        <section id="contact">
          <Contact />
        </section>

        {/* Footer */}
        <Footer />

      </main>

    </div>
  );
}

export default App;