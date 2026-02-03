import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-default navbar-fixed-top">
      <div className="container-fluid">
        <div className="navbar-header">
          <button
            type="button"
            className="navbar-toggle"
            data-toggle="collapse"
            data-target="#myNavbar"
          >
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
          <Link className="navbar-brand" to="/">
            Logo
          </Link>
        </div>
        <div className="collapse navbar-collapse" id="myNavbar">
          <ul className="nav navbar-nav navbar-right">
            <li>
              <Link to="/">HOME</Link>
            </li>
            <li>
              <Link to="/band">BAND</Link>
            </li>
            <li>
              <Link to="/tour">TOUR</Link>
            </li>
            <li>
              <Link to="/contact">CONTACT</Link>
            </li>
            <li className="dropdown">
              <Link className="dropdown-toggle" data-toggle="dropdown" to="#">
                MORE
                <span className="caret"></span>
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link to="#">Merchandise</Link>
                </li>
                <li>
                  <Link to="#">Extras</Link>
                </li>
                <li>
                  <Link to="#">Media</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="#">
                <span className="glyphicon glyphicon-search"></span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
