import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {

  const user = JSON.parse(localStorage.getItem("user"));

  // LOGOUT FUNCTION
  const logout = () => {
    localStorage.clear();          // remove user + token + cart
    window.location.replace("/");  // remove history
  };

  return (
    <div className="navbar">

      <div className="nav-left">
        <h2 className="logo">📚 BookBazar</h2>
      </div>

      <div className="nav-right">

        {/*  Show menu only if logged in */}
        {user && (
          <>
            <Link to="/home">Home</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/history">My Orders</Link>

            {user.role === "admin" && (
              <Link to="/admin">Admin</Link>
            )}

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        )}

        {/* ⭐ If not logged in */}
        {!user && (
          <Link to="/">Login</Link>
        )}

      </div>

    </div>
  );
}