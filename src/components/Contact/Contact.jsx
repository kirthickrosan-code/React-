import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section">

      <div className="contact-header">

        <h1>Contact Us</h1>

        <p>
          We'd love to hear from you. Contact us today and let's make your
          next event unforgettable.
        </p>

      </div>

      <div className="contact-container">

        {/* Left Side */}

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <div className="info-box">
            <h3>📍 Address</h3>
            <p>123 Anna Salai, Chennai, Tamil Nadu</p>
          </div>

          <div className="info-box">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-box">
            <h3>📧 Email</h3>
            <p>rossyevents@gmail.com</p>
          </div>

          <div className="info-box">
            <h3>🕒 Working Hours</h3>
            <p>Monday - Sunday</p>
            <p>9:00 AM - 9:00 PM</p>
          </div>

        </div>

        {/* Right Side */}

        <div className="contact-form">

          <form>

            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <input
              type="text"
              placeholder="Event Type"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;