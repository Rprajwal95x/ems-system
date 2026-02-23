import React from 'react'
import { Link } from 'react-router-dom'

export default function HomeNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar sticky-top">

      <div className="container-fluid">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-4 text-warning" to="/">
          EMV
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          <ul className="navbar-nav me-auto gap-5">

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/about">
                About Us
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/contact">
                Contact Us
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/services">
                Services
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/login">
                Login
              </Link>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  )
}
