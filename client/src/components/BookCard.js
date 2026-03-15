import React from "react";
import { useCart } from "../context/CartContext";
import "../styles/home.css";

export default function BookCard({ book }) {

  const { addToCart } = useCart();

  // ⭐ Check user role
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role === "admin";

  return (
    <div className="book-card">

      <img
        src={book.image || "https://via.placeholder.com/150"}
        alt={book.title}
      />

      <h3 className="book-title">{book.title}</h3>
      <p className="author">{book.author}</p>
      <p className="price">₹{book.price}</p>

      <p className="stock">
        Available: {book.stock > 0 ? book.stock : "Out of Stock"}
      </p>

      {/* ⭐ Button Logic */}
      <button
        onClick={() => addToCart(book)}
        disabled={book.stock === 0 || isAdmin}
        style={{
          background: isAdmin ? "gray" : "",
          cursor: isAdmin ? "not-allowed" : "pointer"
        }}
      >
        {isAdmin
          ? "Admin Mode"
          : book.stock === 0
          ? "Out of Stock"
          : "Add to Cart"}
      </button>

    </div>
  );
}