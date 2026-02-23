import React from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  let navigate=useNavigate("userinfo");

  function logout() {
  localStorage.removeItem("userinfo"); // clear user info
  localStorage.removeItem("isLoggedIn"); // optional if you use it
  window.dispatchEvent(new Event("userChanged")); // update AppContent state
  navigate("/"); // redirect to home so HomeNavbar appears
}
  return (
    <div className="sticky-top">
      <nav className="navbar navbar-expand-lg navbar-dark custom-navbar ">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold fs-4 text-warning" href="#">
            EMV
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 navbar-outline-success gap-5">
              <li className="nav-item">
                 <Link className="nav-link active nav-hover" to="/">
                  Home
                  </Link>
                
              </li>

              <li className="nav-item">
  <Link className="nav-link nav-hover" to="/add-employee">
    Add Employee
  </Link>
</li>

<li className="nav-item">
  <Link className="nav-link nav-hover" to="/view-employee">
    Employee Directory
  </Link>
</li>

<li className="nav-item">
  <Link className="nav-link nav-hover" to="/updateadmin">
    Leave Approvals
  </Link>
</li>

<li className="nav-item">
  <Link className="nav-link nav-hover" to="/about">
    About
  </Link>
</li>

<li className="nav-item">
  <Link className="nav-link nav-hover" to="/contact">
    Contact
  </Link>
</li>




              

             
            </ul>
              <div className="ms-auto">
    <button onClick={logout} className="btn btn-danger">
      Logout
    </button>
  </div>
           
          </div>
        </div>
      </nav>
    </div>
  );
}
