import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        TurfBook
      </Link>

      <div className="nav-links">
        <Link to="/turfs">Browse Turfs</Link>

        {user ? (
          <>
            <Link to="/my-bookings">My Bookings</Link>

            {user.role === "owner" && (
              <>
                <Link to="/owner-dashboard">Owner Dashboard</Link>
                <Link to="/add-courts">Add Courts</Link>
                <Link to="/add-time-slots">Add Time Slots</Link>
              </>
            )}

            {user.role === "admin" && (
              <Link to="/admin-dashboard">Admin Dashboard</Link>
            )}

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}