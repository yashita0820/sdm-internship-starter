
import { Outlet, Link, useNavigate } from "react-router-dom";

function DashboardLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("pathpilot-login");
    navigate("/");
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>My Dashboard</h2>
        <Link to="/">Back to Home</Link>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <section className="dashboard-content">
        <h2>Welcome to your learning dashboard! 👋</h2>
        <p>Your learning journey starts here. Keep exploring and growing!</p>
        <Outlet />
      </section>
    </div>
  );
}

export default DashboardLayout;
