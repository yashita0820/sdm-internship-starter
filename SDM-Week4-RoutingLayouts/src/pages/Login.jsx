
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    localStorage.setItem("pathpilot-login", "true");
    navigate("/dashboard");
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>Login to PathPilot</h1>
        <p>Continue your learning journey.</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="btn primary login-btn">
            Login →
          </button>
        </form>

        <p className="login-note">
          Demo login: Enter any valid email and password.
        </p>

        <Link to="/" className="back-link">← Back to Home</Link>
      </div>
    </section>
  );
}

export default Login;
