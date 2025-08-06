import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import "./Navbar.css";
import logo from "../assets/logo3.png";

function Navbar({ customBg }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // NEW

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const handleLogout = () => {
    setIsLoggedIn(false);
    setDropdownOpen(false);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen); // NEW

  return (
    <>
      <nav className={`navbar ${customBg ? customBg : ""}`}>
        <div className="container navbar-container d-flex align-items-center justify-content-between">
          
          {/* Logo */}
          <Link to="/" className="navbar-brand d-flex align-items-center">
            <img src={logo} alt="Logo" className="logo me-2" style={{ height: "60px" }} />
          </Link>


          {/* Navigation Links */}
          <div className={`nav-links ${menuOpen ? "show" : ""}`}>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/events" onClick={() => setMenuOpen(false)}>Events</Link>

            {/* <Link to="/" onClick={() => setMenuOpen(false)}>Gallery</Link> */}
            <Link to="/consent" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          </div>

          {/* User Icon */}
          <div className="user-icon-container" onClick={toggleDropdown}>
            <FaUserCircle className="user-icon" />
            {dropdownOpen && (
              <div className="dropdown">
                {isLoggedIn ? (
                  <>
                    <Link to="/profile">Profile</Link>
                    <button onClick={handleLogout}>Logout</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => setShowLoginForm(true)}>Login</button>
                    <button onClick={() => setShowRegisterForm(true)}>Register</button>
                  </>
                )}
              </div>
            )}
          </div>


          {/* Toggler for Mobile */}
          <div className="mobile-menu-icon d-md-none" onClick={toggleMenu}>
            {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </div>
          
        </div>
      </nav>

      {/* Modals */}
      {showLoginForm && (
        <LoginForm
          onClose={() => setShowLoginForm(false)}
          onSwitch={() => {
            setShowLoginForm(false);
            setShowRegisterForm(true);
          }}
        />
      )}
      {showRegisterForm && (
        <RegisterForm
          onClose={() => setShowRegisterForm(false)}
          onBackToLogin={() => {
            setShowRegisterForm(false);
            setShowLoginForm(true);
          }}
        />
      )}
    </>
  );
}

export default Navbar;