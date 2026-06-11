import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");

    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <button className="navbar-logo">
          TaskMaster
        </button>

        <div className="navbar-right">

          {token ? (

            <div className="navbar-user">

              <span className="username">
                👤 {username}
              </span>

              <button
                className="nav-btn logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>

            </div>

          ) : (

            <div className="navbar-buttons">

              <Link to="/login" className="nav-btn login-btn">
                Login
              </Link>

              <Link to="/register" className="nav-btn register-btn">
                Register
              </Link>

            </div>

          )}

          

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
