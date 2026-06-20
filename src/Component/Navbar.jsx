import React from 'react'
import "../Component/Navbar.css"

import heroImg from '../assets/demo.png'


import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import { faCartArrowDown } from "@fortawesome/free-solid-svg-icons";

export const Nav = () => {
  return (
    <>
      <div className="navbar">
        <img
          src={heroImg}
          alt="demo logo"
          style={{ height: "90px", width: "90px" }}
        />

        <ul>
          <li>
            {" "}
            <a href="#">Home</a>
          </li>
          <li>
            {" "}
            <a href="#">About us</a>
          </li>
          <li>
            {" "}
            <a href="#">Desclimer</a>
          </li>
          <li>
            {" "}
            <a href="#">Contact us</a>
          </li>
        </ul>

        <div className="searchbox">
          <input type="search" placeholder="Search across the vlog" />
          <button id="btn">Search</button>

          <div className="icons">
            <FontAwesomeIcon icon={faUser} id="usericon" />
            <FontAwesomeIcon icon={faCartArrowDown} id='cart' />
          </div>
        </div>
      </div>
    </>
  );
}
