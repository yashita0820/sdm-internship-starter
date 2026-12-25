import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <span className="eyebrow">YOUR LEARNING JOURNEY STARTS HERE</span>

      <h1>
        Learn something new.
        <br />
        <span>Every single day.</span>
      </h1>

      <p>
        Discover courses, build skills, and take the next step towards your goals.
      </p>

      <div className="hero-buttons">
        <Link to="/courses" className="btn primary">
          Explore Courses
        </Link>

        <Link to="/login" className="btn secondary">
          Login to Continue
        </Link>
      </div>
    </section>
  );
}

export default Home;