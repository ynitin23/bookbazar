import React, { useEffect, useState } from "react";
import API from "../Api";
import Navbar from "../components/Navbar";
import "../styles/admin.css";

export default function Admin() {

  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    price: "",
    stock: "",
    image: "",
    tags: ""
  });

  const loadBooks = async () => {
    const res = await API.get("/books");
    setBooks(res.data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const addBook = async () => {
    if (!newBook.title || !newBook.author || !newBook.price)
      return alert("Fill required fields");

    await API.post("/books", {
      ...newBook,
      price: Number(newBook.price),
      stock: Number(newBook.stock || 0),
      tags: newBook.tags ? newBook.tags.split(",") : []
    });

    setNewBook({
      title: "",
      author: "",
      price: "",
      stock: "",
      image: "",
      tags: ""
    });

    loadBooks();
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    await API.delete("/books/" + id);
    loadBooks();
  };

  const saveEdit = async () => {
    await API.put("/books/" + editBook._id, editBook);
    setEditBook(null);
    loadBooks();
  };

  return (
    <div className="admin-page">

      <Navbar />

      <div className="admin-container">

        <h2 className="admin-title">📊 Admin Dashboard</h2>

        {/* CLEAN ADD BOOK FORM */}
        <h3 className="section-title">Add New Book</h3>

        <div className="book-form">

          <input
            placeholder="Title"
            value={newBook.title}
            onChange={e => setNewBook({ ...newBook, title: e.target.value })}
          />

          <input
            placeholder="Author"
            value={newBook.author}
            onChange={e => setNewBook({ ...newBook, author: e.target.value })}
          />

          <input
            placeholder="Price"
            value={newBook.price}
            onChange={e => setNewBook({ ...newBook, price: e.target.value })}
          />

          <input
            placeholder="Stock"
            value={newBook.stock}
            onChange={e => setNewBook({ ...newBook, stock: e.target.value })}
          />

          <input
            placeholder="Image URL"
            value={newBook.image}
            onChange={e => setNewBook({ ...newBook, image: e.target.value })}
          />

          <input
            placeholder="Tags (comma separated)"
            value={newBook.tags}
            onChange={e => setNewBook({ ...newBook, tags: e.target.value })}
          />

        </div>

        <button className="add-btn" onClick={addBook}>
          Add Book
        </button>

        <hr />

        <table className="admin-table">

          <thead>
            <tr>
              <th className="col-title">Title</th>
              <th className="col-price">Price</th>
              <th className="col-action">Action</th>
            </tr>
          </thead>

          <tbody>
            {books.map(b => (
              <tr key={b._id}>
                <td className="col-title">{b.title}</td>
                <td className="col-price">₹{b.price}</td>

                <td className="col-action">
                  <button
                    className="edit-btn"
                    onClick={() => setEditBook(b)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteBook(b._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

        {editBook && (
          <div className="edit-box">

            <h3>Edit Book</h3>

            <input
              placeholder="Title"
              value={editBook.title}
              onChange={e => setEditBook({ ...editBook, title: e.target.value })}
            />

            <input
              placeholder="Author"
              value={editBook.author}
              onChange={e => setEditBook({ ...editBook, author: e.target.value })}
            />

            <input
              placeholder="Price"
              value={editBook.price}
              onChange={e => setEditBook({ ...editBook, price: e.target.value })}
            />

            <input
              placeholder="Stock"
              value={editBook.stock}
              onChange={e => setEditBook({ ...editBook, stock: e.target.value })}
            />

            <button className="save-btn" onClick={saveEdit}>
              Save
            </button>

            <button
              className="cancel-btn"
              onClick={() => setEditBook(null)}
            >
              Cancel
            </button>

          </div>
        )}

      </div>

    </div>
  );
}
