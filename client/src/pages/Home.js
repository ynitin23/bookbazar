import React, { useEffect, useState } from "react";
import API from "../Api";
import BookCard from "../components/BookCard";
import Navbar from "../components/Navbar";
import "../styles/home.css";

export default function Home() {

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ⭐ Get user role
  const user = JSON.parse(localStorage.getItem("user"));

  // LOAD BOOKS
  useEffect(() => {
    API.get("/books")
      .then(res => {
        setBooks(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Backend not connected");
        setLoading(false);
      });
  }, []);

  // SEARCH FILTER
  const filteredBooks = books.filter(book =>
    (book.title || "").toLowerCase().includes(search.toLowerCase()) ||
    (book.author || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-page">

      <Navbar />

      <div className="home-container">

        <h2 className="home-title">All Books</h2>

        {/* SEARCH */}
        <input
          className="search-bar"
          placeholder="Search books by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="book-grid">

          {loading && <p>Loading books...</p>}

          {!loading && filteredBooks.length === 0 &&
            <p>No books found</p>
          }

          {!loading && filteredBooks.map(book => (
            <BookCard
              key={book._id}
              book={book}
              disableCart={user?.role === "admin"}  // ⭐ disable for admin
            />
          ))}

        </div>

      </div>
    </div>
  );
}