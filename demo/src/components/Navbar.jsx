import { NavLink } from "react-router-dom";

const Navbar = ({ userCount, theme, onToggleTheme }) => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">M</span>
          <span>MONO</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link${isActive ? " active" : ""}`
            }
          >
            Directory
          </NavLink>
          <NavLink
            to="/overview"
            className={({ isActive }) =>
              `nav-link${isActive ? " active" : ""}`
            }
          >
            Overview
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `nav-link${isActive ? " active" : ""}`
            }
          >
            Settings
          </NavLink>
        </nav>

        <div className="nav-actions">
          <span className="badge-count">{userCount} records</span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={onToggleTheme}
            aria-label="Toggle monochrome theme"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
