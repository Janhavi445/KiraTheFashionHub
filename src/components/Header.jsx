import React from 'react'
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";


function Header() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">

          <nav style={{ backgroundColor: "black" }}>
            <Link to="/">
              <img
                src="/logo.jpg"
                alt="Kaira Fashion Logo"
                style={{ height: "100px", backgroundColor: "black" }}
              />
            </Link>


          </nav>


          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item dropdown">
                
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Collections
                </a>

                <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li><a className="dropdown-item" href="#">Bridal Wear</a></li>
                  <li><a className="dropdown-item" href="#">Party Wear</a></li>
                  <li><a className="dropdown-item" href="#">Formal Wear</a></li>
                  <li><a className="dropdown-item" href="#">Casual Wear</a></li>
                  <li><a className="dropdown-item" href="#">Traditional Wear</a></li>
                </ul>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>




              <li className= "nav-item">
                <Link className="nav-link" to="/cart">Cart</Link>
              </li>

              <li className= "nav-item" >
                <Link to="/wishlist" className="nav-link">
                  <FaHeart className="text-danger" /> Wishlist
                </Link>

              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin">Admin</Link>
              </li>
            </ul>


            <form className=" d-flex mx-auto" style={{ maxWidth: "400px", width: "100%" }}>
              <input
                className= "form-control me-2"
                type= "search"
                placeholder= "Search"
              />
              <button className= "btn btn-outline-success" type="submit">
                Search
              </button>
            </form>

            <div className= "auth m-1">
              <Link to={ "/login" } className="btn btn-primary">Login</Link>
            </div>
            
            <div className= "auth">
              <Link to={ "/signup" } className="btn btn-primary">Signup</Link>
            </div>
            
{/* 
              <div className="auth">
              <Link to={"/admin"} className="btn btn-primary">Admin</Link>
            </div> */}

          </div>
        </div>
      </nav>
    </>
  )
}

export default Header;
