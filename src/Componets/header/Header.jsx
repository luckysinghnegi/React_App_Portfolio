// Header.jsx
import { NavLink } from "react-router-dom";

function Header() {
  const linkStyle = {
    textDecoration: "none",
    fontWeight: "500",
    padding: "8px 16px",
    borderRadius: "6px",
    transition: "all 0.2s ease",
    fontSize: "0.95rem",
    color: "#4b5563"
  };

  const getActiveStyle = (isActive) => ({
    ...linkStyle,
    color: isActive ? "#3b82f6" : "#4b5563",
    background: isActive ? "#eff6ff" : "transparent",
    fontWeight: isActive ? "600" : "500"
  });

  return (
    <header
      style={{
        display: "flex",
        width: "100%",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        background: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        position: "sticky",
        top: "0",
        zIndex: 1000,
        maxWidth: "1400px",
        margin: "0 auto"
      }}
    >
      {/* Logo */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "12px"
      }}>
        <div style={{
          width: "32px",
          height: "32px",
          background: "#3b82f6",
          borderRadius: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          color: "white",
          fontWeight: "bold"
        }}>
          LS
        </div>
        <h1
          style={{
            fontSize: "1.5rem",
            fontWeight: "700",
            color: "#1a1a1a",
            margin: 0
          }}
        >
          Lucky Singh
        </h1>
      </div>

      {/* Main Navigation */}
      <nav style={{
        display: "flex",
        gap: "8px"
      }}>
        <NavLink to="/" style={({ isActive }) => getActiveStyle(isActive)}>
          Home
        </NavLink>
        <NavLink to="/about" style={({ isActive }) => getActiveStyle(isActive)}>
          About
        </NavLink>
        <NavLink to="/contact" style={({ isActive }) => getActiveStyle(isActive)}>
          Services
        </NavLink>
        <NavLink to="/github" style={({ isActive }) => getActiveStyle(isActive)}>
          Portfolio
        </NavLink>
      </nav>

      {/* Contact Button */}
      <div>
        <NavLink
          to="/contact"
          style={{
            ...linkStyle,
            color: "white",
            background: "#3b82f6",
            fontWeight: "600",
            padding: "10px 20px"
          }}
          onMouseEnter={(e) => e.target.style.background = "#2563eb"}
          onMouseLeave={(e) => e.target.style.background = "#3b82f6"}
        >
          Get In Touch
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
