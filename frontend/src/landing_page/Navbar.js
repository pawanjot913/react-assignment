import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar border-bottom navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid ps-5 ms-5">
        <Link className="navbar-brand ps-5 ms-5" to="/">
          <img width="21%" src="media/logo.svg" alt="Logo" />
        </Link>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/signup">
                Signup
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/pricing">
                Pricing
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/support">
                Support
              </Link>
            </li>
          </ul>
          <form className="d-flex" role="search"></form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
