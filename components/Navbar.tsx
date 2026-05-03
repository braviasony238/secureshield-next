"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <span className="logo-icon">🛡️</span>
        <span>SecureShield Consulting</span>
      </div>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Open navigation menu"
      >
        ☷
      </button>

      <ul className={`nav-links ${open ? "active" : ""}`}>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#proof">Experience</a></li>
        <li><a href="#timeline">Process</a></li>
        <li><a href="#why">Why Us</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}