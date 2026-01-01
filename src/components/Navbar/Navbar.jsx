import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="position-fixed top-0 start-0 w-100 py-3 px-md-5 d-flex align-items-center justify-content-between">
      <Link to="/home" className="text-decoration-none"><h1 className="my-0 ms-md-5 fw-bold">START FRAMEWORK</h1></Link>

      <ul className="list-unstyled d-flex justify-content-center align-items-center flex-sm-column flex-md-row me-5 my-auto">
        <li className="mx-3">
          <NavLink to="/about" id="nav-link" className={({ isActive }) => (isActive ? "text-decoration-none py-2 rounded fs-5 activ-link" : "text-decoration-none fs-5")}>ABOUT</NavLink>
        </li>
        <li className="mx-3">
          <NavLink to="/portfolio" id="nav-link" className={({ isActive }) => (isActive ? "text-decoration-none fs-5 py-2 rounded activ-link" : "text-decoration-none fs-5")}>PORTFOLIO</NavLink>
        </li>
        <li className="mx-3">
          <NavLink to="/contact" id="nav-link" className={({ isActive }) => (isActive ? "text-decoration-none fs-5 py-2 rounded activ-link" : "text-decoration-none fs-5")}>CONTACT</NavLink>
        </li>
      </ul>
    </nav>
  );
}