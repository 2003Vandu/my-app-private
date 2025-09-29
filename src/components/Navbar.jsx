import React from "react";


const Navbar = (props) => {
  return (
    <>
      <nav
        className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}
      >
        <div className="container-fluid">
          {/* Brand */}
          <a className="navbar-brand " herf="/">
            {props.title}
          </a>

          {/* Toggler button for mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav as and search */}
          <div className="collapse  navbar-collapse " id="navbarNav">
            {/* Left side nav as */}
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-a active" herf="/">
                  {props.homes}
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-a" herf="/about">
                  {props.aboutext}
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-a" herf="/Contact">
                  {props.Contact}
                </a>
              </li>
            </ul>

            {/* Right side search */}
          </div>
          <form className="d-flex " role="search">

            {/*Switch for dark mode*/}
            <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
            <input
              className="form-check-input"
              type="checkbox"
              role="switch"
              id="modeSwitch"
              color="black"
              onChange={props.toggelmode}
            />
              <label className="form-check-label" htmlFor="switchCheckChecked">
                dark mode
              </label>
            </div>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
