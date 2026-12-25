import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">PathPilot</Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/login" className="login-nav">Login</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;