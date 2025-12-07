// src/components/AppLayout.jsx
import React from "react";
import { NavLink } from "react-router-dom";

const AppLayout = ({ children }) => {
  return (
    <div className="app">
      <header className="site-header">
        <div className="logo">MH.dev</div>
        <nav className="nav">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <NavLink to="/projects" className="nav-link">
            Projects
          </NavLink>
          <NavLink to="/resume" className="nav-link">
            Resume
          </NavLink>
          <NavLink to="/gallery" className="nav-link">
            Gallery
          </NavLink>
          <NavLink to="/contact" className="nav-link">
            Contact
          </NavLink>
        </nav>
      </header>

      <main className="page">{children}</main>

      <footer className="site-footer">
        <p>
          © {new Date().getFullYear()} Michael Hernandez · Built with React &
          the stuff from CS601.
        </p>
      </footer>
    </div>
  );
};

export default AppLayout;
