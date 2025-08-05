import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './header.css';

function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("mydata");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("mydata");
    setUser(null);
    navigate("/"); 
  };

  return (
    <header className="header_section">
      <div className="header_top">
        <div className="container-fluid contact_link-container">
          <a href="/" className="contact_link1">
            <i className="fa fa-map-marker" aria-hidden="true"></i>
            <span>Vadodara,Gujarat</span>
          </a>
          <a href="/" className="contact_link2">
            <i className="fa fa-phone" aria-hidden="true"></i>
            <span>Call : +91 9426233075</span>
          </a>
          <a href="/" className="contact_link3">
            <i className="fa fa-envelope" aria-hidden="true"></i>
            <span>Nish6557@gmail.com</span>
          </a>
        </div>
      </div>

      <div className="header_bottom">
        <div className="container-fluid">
          <nav className="navbar navbar-expand-lg custom_nav-container">
            <Link className="navbar-brand" to="/">
              <span>Aviation</span>
            </Link>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent">
              <span className=""></span>
            </button>
            <div className="collapse navbar-collapse ml-auto" id="navbarSupportedContent">
              <ul className="navbar-nav">
                <li className="nav-item active"><Link className="nav-link" to="/">Home</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/service">Services</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/country">Countries</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/contact">Contact us</Link></li>

                {!user ? (
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">Register/login</Link>
                  </li>
                ) : (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/dashboard">Welcome: {user.sname}</Link>
                    </li>
                    <li className="nav-item">
                      <button className="nav-link btn btn-link" style={{ color: 'white' }} onClick={logout}>Logout</button>
                    </li>
                    <li className="nav-item"><Link className="nav-link" to="/add">Add One</Link></li>
                  </>
                )}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
