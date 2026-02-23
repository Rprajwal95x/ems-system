import React from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

export default function EmpNav() {
  const navigate = useNavigate();

  // get user info from localStorage
  const user = JSON.parse(localStorage.getItem("userinfo"));

  function logout() {
    localStorage.removeItem("userinfo");
    localStorage.removeItem("isLoggedIn");
    window.dispatchEvent(new Event("userChanged"));
    navigate("/");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar sticky-top">
      <div className="container-fluid">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-4 text-warning" to="">
          EMV
        </Link>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          {/* LEFT MENU */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-5">
            <li className="nav-item ">
              <Link className="nav-link nav-hover" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/about">About Us</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/contact">Contact Us</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/service">Service</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/levave">Leave</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/Viewstutus">Leave Status</Link>
            </li>
          </ul>

          
          <div className="d-flex align-items-center gap-3">

            {user && (
              <span className="text-white fw-semibold">
                👤 {user.firstname || user.name}
              </span>
            )}

            <button onClick={logout} className="btn btn-danger">
              Logout
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
}