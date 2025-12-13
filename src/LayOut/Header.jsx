// Header.jsx
import { NavLink } from "react-router-dom";

function Header() {
  const getLinkClass = (isActive) => {
    const baseClass = "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200";
    return isActive 
      ? `${baseClass} text-blue-500 bg-blue-50 font-semibold` 
      : `${baseClass} text-gray-600 hover:text-blue-500`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="flex justify-between items-center px-10 py-5 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center text-white font-bold text-lg">
            LS
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Lucky Singh
          </h1>
        </div>

        {/* Main Navigation */}
        <nav className="flex gap-1">
          <NavLink 
            to="/" 
            className={({ isActive }) => getLinkClass(isActive)}
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => getLinkClass(isActive)}
          >
            About
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => getLinkClass(isActive)}
          >
            Services
          </NavLink>
          <NavLink 
            to="/github" 
            className={({ isActive }) => getLinkClass(isActive)}
          >
            Github
          </NavLink>
          <NavLink 
            to="/user" 
            className={({ isActive }) => getLinkClass(isActive)}
          >
            User
          </NavLink>
        </nav>

        {/* Contact Button */}
        <NavLink
          to="/contact"
          className="px-5 py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600 transition-colors duration-200"
        >
          Get In Touch
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
