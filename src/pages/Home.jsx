import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

/**
 * Home.jsx — Protected home page.
 * Reads the logged-in user from localStorage and displays a welcome message.
 * Renders the Navbar with a logout button.
 */
function Home() {
  const navigate = useNavigate();

  // Store the user object from localStorage
  const [user, setUser] = useState(null);

  /**
   * useEffect — Runs once on mount.
   * Reads user from localStorage. If not found, redirect to login.
   */
  useEffect(() => {
    const stored = localStorage.getItem("authUser");
    if (!stored) {
      navigate("/login");
      return;
    }
    try {
      setUser(JSON.parse(stored));
    } catch {
      // If JSON is malformed, clear and redirect
      localStorage.removeItem("authUser");
      navigate("/login");
    }
  }, [navigate]);

  // While user data is loading, show nothing (or a spinner)
  if (!user) return null;

  return (
    <div className="home-wrapper">
      {/* Top navigation bar */}
      <Navbar userName={user.firstName} />

      {/* Main content area */}
      <main className="home-content">
        <div className="welcome-card">
          {/* Avatar placeholder */}
          <div className="avatar">{user.firstName?.charAt(0).toUpperCase()}</div>

          <h1 className="welcome-title">
            Welcome back, <span className="highlight">{user.firstName}!</span>
          </h1>

          <p className="welcome-subtitle">
            You are successfully logged in. This is your protected home page.
          </p>

          {/* Info block */}
          <div className="info-block">
            <div className="info-item">
              <span className="info-label">Logged in as</span>
              <span className="info-value">{user.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Session</span>
              <span className="info-value status-active">● Active</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Home;