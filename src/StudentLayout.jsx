import React, { useEffect, useState } from "react";
import { useNavigate, useLocation, Link, NavLink, Outlet } from "react-router-dom";
import "./StudentHome.css";

const ICONS = {
  cap: "M2 9l10-5 10 5-10 5L2 9zm4 2.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6",
  home: "M3 11l9-7 9 7M5 9.5V20h5v-6h4v6h5V9.5",
  book: "M12 6c-2-1.5-5-2-9-1.5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5v-14c-4-.5-7 0-9 1.5zm0 0v14",
  chart: "M4 4v16h16M8 15l3.5-4 3 2.5L20 7",
  file: "M14 3H6v18h12V7l-4-4zm0 0v4h4M9 13h6M9 17h6",
  calendar: "M4 6h16v15H4V6zm0 5h16M8 3v5m8-5v5",
  library: "M4 4h4v16H4V4zm4 0h4v16H8V4zm6 1l3.8-1 4 15.5-3.8 1L14 5z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9c0-4 3.6-6 8-6s8 2 8 6",
  settings: "M4 6h9m4 0h3M4 12h3m4 0h9M4 18h11m4 0h1M15 4v4M9 10v4M17 16v4",
  logout: "M10 4H4v16h6M16 8l4 4-4 4M20 12H9",
  bell: "M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9zm4 11a2.2 2.2 0 0 0 4 0",
  arrow: "M5 12h14m-6-6l6 6-6 6",
};

// "/StudentHome" is the route your login page redirects to
const MENU = [
  ["/StudentHome", "home", "Home"],
  ["/courses", "book", "My Courses"],
  ["/results", "chart", "Results"],
  ["/assignments", "file", "Assignments"],
  ["/timetable", "calendar", "Timetable"],
  ["/library", "library", "Digital Library"],
  ["/profile", "user", "Profile"],
  ["/settings", "settings", "Settings"],
];

export function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

export function getUserName() {
  try {
    return JSON.parse(localStorage.getItem("user"))?.name || "Student";
  } catch {
    return "Student";
  }
}

// Sidebar and top bar shared by every student page
function StudentLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const name = getUserName();

  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="sh">
      <aside className={`sh-side ${menuOpen ? "open" : ""}`}>
        <div className="sh-brand">
          <span className="sh-logo"><Icon name="cap" size={19} /></span>
          <div>
            <strong>UniPortal</strong>
            <small>Student Panel</small>
          </div>
        </div>

        <nav className="sh-nav" aria-label="Student menu">
          {MENU.map(([to, icon, label]) => (
            <NavLink key={to} to={to} end onClick={() => setMenuOpen(false)}>
              <Icon name={icon} />
              {label}
            </NavLink>
          ))}
        </nav>

        <button type="button" className="sh-logout" onClick={handleLogout}>
          <Icon name="logout" />
          Logout
        </button>
      </aside>

      {menuOpen && <div className="sh-shade" onClick={() => setMenuOpen(false)} />}

      <div className="sh-body">
        <header className="sh-top">
          <button type="button" className="sh-burger" onClick={() => setMenuOpen(true)}
            aria-label="Open menu" aria-expanded={menuOpen}>
            <i /><i /><i />
          </button>
          <span className="sh-university">University Digital Platform</span>
          <Link to="/announcements" className="sh-round" aria-label="Announcements">
            <Icon name="bell" />
          </Link>
          <Link to="/profile" className="sh-avatar" aria-label="Your profile">
            {name.charAt(0).toUpperCase()}
          </Link>
        </header>

        {/* The current page appears here */}
        <main className="sh-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default StudentLayout;