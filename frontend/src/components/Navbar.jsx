import React from "react";
import "../App.css";
import "../index.css";

function Navbar() {
  return (
  <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3 fixed-top">
  <div className="container d-flex justify-content-between align-items-center">
   
    <a className="navbar-brand" href="#">
  WasteWise<br />
  <span className="logo-subline">LK</span>
</a>

   
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
      aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>

   
    <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
      <ul className="navbar-nav mb-2 mb-lg-0 gap-5"> 
        <li className="nav-item">
          <a className="nav-link" href="#">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">About</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" id="servicesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Services
          </a>
          <ul className="dropdown-menu dropdown-menu-dark" aria-labelledby="servicesDropdown">
            <li><a className="dropdown-item" href="#">Truck Tracking</a></li>
            <li><a className="dropdown-item" href="#">Schedules</a></li>
            <li><a className="dropdown-item" href="#">Recycling</a></li>
          </ul>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="#">Contact</a>
        </li>
      </ul>
    </div>

    
    <a className="btn btn-success px-3 d-none d-lg-block" href="#">Sign In</a>
  </div>
</nav>

  );
}

export default Navbar;
