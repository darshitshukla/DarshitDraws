import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo-container">
          <img src="/images/logo.png" alt="DarshitDraws Logo" className="logo-img" />
          <span className="logo-text">DarshitDraws</span>
        </Link>
      </div>

      <nav className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/gallery">Gallery</Link>
         <Link to="/prints">Prints</Link> 
        <Link to="/commissions">Commissions</Link>
        <Link to="/contact" className="contact-btn">Contact</Link>
      </nav>
    </header>
  );
}

export default Navbar;
