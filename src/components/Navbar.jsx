import { useNavigate } from "react-router-dom";

/**
 * Navbar.jsx — Top navigation bar shown on authenticated pages (e.g., Home).
 * Displays the app name/logo and a Logout button.
 *
 * Props:
 *  - userName: string — The logged-in user's first name (optional)
 */
function Navbar({ userName = "" }) {
  const navigate = useNavigate();

  /** Clears localStorage and redirects to login */
  function handleLogout() {
    localStorage.removeItem("authUser");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <svg className="navbar-logo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="32" height="32" aria-label="OAuth logo">
  <circle cx="100" cy="100" r="95" fill="#EB5424" />
  <path d="M100 40 C72 40 50 62 50 90 C50 108 59 124 73 134 L73 160 L90 160 L90 148 L110 148 L110 160 L127 160 L127 134 C141 124 150 108 150 90 C150 62 128 40 100 40Z" fill="white" />
  <circle cx="100" cy="88" r="22" fill="#EB5424" />
  <rect x="91" y="100" width="18" height="30" rx="3" fill="#EB5424" />
</svg>
        <span className="navbar-title">AuthApp</span>
      </div>

      <div className="navbar-right">
        {userName && (
          <span className="navbar-greeting">Hello, {userName}</span>
        )}
        <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;