import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="main-header">
      <div className="logo">🇵🇰 Pakistan Travel Places</div>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#destinations">Destinations</a>
        <a href="#packages">Packages</a>
        <div className="dropdown">
          <button className="dropbtn">Honeymoon Tours ▼</button>
          <div className="dropdown-content">
            <a href="#economics">Economics</a>
            <a href="#standard">Standard</a>
            <a href="#luxury">Luxury</a>
          </div>
        </div>
        <a href="#blog">Blog</a>
        <a href="#about">About Us</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
