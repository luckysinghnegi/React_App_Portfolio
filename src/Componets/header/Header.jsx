// Header.jsx
import { useContext } from "react";
import { NavLink } from "react-router-dom";
import Context from "../../context/Context"; // Ensure this path is correct

function Header() {
  const {user}= useContext(Context);

  const linkStyle = {
    textDecoration: "none",
    fontWeight: "600",
    padding: "12px 20px",
    borderRadius: "12px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    overflow: "hidden",
    fontSize: "0.95rem",
    letterSpacing: "0.025em"
  };

  const getActiveStyle = (isActive) => ({
    ...linkStyle,
    color: isActive ? "#ffffff" : "#1e293b",
    background: isActive 
      ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" 
      : "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    border: isActive 
      ? "1px solid rgba(255, 255, 255, 0.2)" 
      : "1px solid rgba(255, 255, 255, 0.1)",
    boxShadow: isActive 
      ? "0 8px 32px rgba(102, 126, 234, 0.3)" 
      : "0 4px 16px rgba(0, 0, 0, 0.1)",
    transform: isActive ? "translateY(-2px)" : "translateY(0)"
  });

  return (
    <header
      style={{
        display: "flex",
        width: "95%",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 40px",
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
        borderRadius: "20px",
        margin: "20px auto",
        position: "sticky",
        top: "20px",
        zIndex: 1000,
        border: "1px solid rgba(255, 255, 255, 0.2)",
        maxWidth: "1400px"
      }}
    >
      {/* Logo */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "12px"
      }}>
        <div style={{
          width: "40px",
          height: "40px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.5rem",
          color: "white",
          fontWeight: "bold"
        }}>
          🚀
        </div>
        <h1
          style={{
            fontSize: "1.8rem",
            fontWeight: "800",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            margin: 0,
            letterSpacing: "-0.02em"
          }}
        >
          MyApp
        </h1>
      </div>

      {/* Main Navigation */}
      <nav style={{ 
        display: "flex", 
        gap: "8px",
        background: "rgba(255, 255, 255, 0.5)",
        padding: "8px",
        borderRadius: "16px",
        border: "1px solid rgba(255, 255, 255, 0.2)"
      }}>
        <NavLink to="/" style={({ isActive }) => getActiveStyle(isActive)}>
          Home
        </NavLink>
        <NavLink to="/about" style={({ isActive }) => getActiveStyle(isActive)}>
          About
        </NavLink>
        <NavLink to="/contact" style={({ isActive }) => getActiveStyle(isActive)}>
          Contact
        </NavLink>
        <NavLink to="/github" style={({ isActive }) => getActiveStyle(isActive)}>
          Github
        </NavLink>
        <NavLink to="/hello" style={({ isActive }) => getActiveStyle(isActive)}>
          Github{user? user.login:"hello"}
        </NavLink>
      </nav>
      

      {/* Auth Buttons */}
      <div style={{ 
        display: "flex", 
        gap: "12px"
      }}>
        <NavLink 
          to="/login" 
          style={{
            ...linkStyle,
            color: "#667eea",
            background: "rgba(102, 126, 234, 0.1)",
            border: "1px solid rgba(102, 126, 234, 0.2)"
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(102, 126, 234, 0.15)";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(102, 126, 234, 0.1)";
            e.target.style.transform = "translateY(0)";
          }}
        >
          Login
        </NavLink>
        <NavLink 
          to="/register" 
          style={{
            ...linkStyle,
            color: "white",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            boxShadow: "0 4px 16px rgba(102, 126, 234, 0.3)"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 8px 25px rgba(102, 126, 234, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 16px rgba(102, 126, 234, 0.3)";
          }}
        >
          Register
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
