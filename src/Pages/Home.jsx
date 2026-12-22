
import Navbar from "../components/Navbar";
import "../App.css";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">YOUR HEALTH, OUR PRIORITY</p>
          <h1>
            Caring for You.
            <br />
            Every Step of the Way.
          </h1>
          <p className="hero-description">
            Welcome to MediCare, where compassionate care
            meets modern healthcare services.
          </p>
          <a href="#contact" className="primary-button">
            Book an Appointment
          </a>
        </div>
      </section>

      <section className="about" id="about">
        <h2>Your Health Matters to Us</h2>
        <p>
          MediCare provides quality healthcare through
          experienced doctors and modern facilities.
        </p>
      </section>

      <section className="services" id="services">
        <h2>Our Healthcare Services</h2>
      </section>

      <section className="contact" id="contact">
        <h2>Need Medical Assistance?</h2>
        <p>Contact MediCare for healthcare services.</p>
      </section>

      <footer className="footer">
        <h2>MediCare<span>+</span></h2>
        <p>Quality Healthcare. Compassionate Care.</p>
      </footer>
    </>
  );
}

export default Home;
