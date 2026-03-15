import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Cart() {

  const { cart, removeFromCart, updateQty } = useCart();   // ⭐ added updateQty
  const nav = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const nameRegex = /^[A-Za-z ]*$/;
  const addressRegex = /^[A-Za-z0-9 ,.-]*$/;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const removeItem = (id) => {
    if (window.confirm("Remove this book?")) {
      removeFromCart(id);
    }
  };

  // ⭐ Increase / Decrease Qty
  const increase = (item) => {
    updateQty(item._id, item.qty + 1);
  };

  const decrease = (item) => {
    if (item.qty > 1)
      updateQty(item._id, item.qty - 1);
    else
      removeItem(item._id);
  };

  const handleOrder = () => {
    if (!name || !address)
      return alert("Please enter name and address");

    if (!/^[A-Za-z ]+$/.test(name))
      return alert("Name must contain only letters");

    if (!/^[A-Za-z0-9 ,.-]+$/.test(address))
      return alert("Invalid address");

    localStorage.setItem("orderName", name);
    localStorage.setItem("orderAddress", address);
    nav("/orders");
  };

  const handleNameChange = e => {
    if (nameRegex.test(e.target.value))
      setName(e.target.value);
  };

  const handleAddressChange = e => {
    if (addressRegex.test(e.target.value))
      setAddress(e.target.value);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(120deg,#1e3c72,#2a5298)",
      paddingBottom: "50px"
    }}>
      <Navbar />

      <div style={{
        maxWidth: "800px",
        margin: "40px auto",
        background: "white",
        padding: "30px",
        borderRadius: "15px"
      }}>
        <h2 style={{ color: "#1e3c72" }}>Your Cart</h2>

        {cart.length === 0 && <p>Cart is empty</p>}

        {cart.map(item => (
          <div key={item._id} style={{
            marginBottom: 12,
            padding: 10,
            borderBottom: "1px solid #eee"
          }}>
            <b>{item.title}</b> — ₹{item.price}

            {/* ⭐ Quantity Buttons */}
            <div style={{ display: "inline-block", marginLeft: 10 }}>
              <button onClick={() => decrease(item)}>-</button>
              <span style={{ margin: "0 10px" }}>{item.qty}</span>
              <button onClick={() => increase(item)}>+</button>
            </div>

            <button
              onClick={() => removeItem(item._id)}
              style={{
                marginLeft: 15,
                background: "red",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "5px"
              }}
            >
              Remove
            </button>
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <h3>Total: ₹{total}</h3>

            {!showForm && (
              <button
                onClick={() => setShowForm(true)}
                style={{
                  padding: "10px 20px",
                  background: "#1e3c72",
                  color: "white",
                  border: "none",
                  borderRadius: "6px"
                }}>
                Place Order
              </button>
            )}

            {showForm && (
              <div style={{ marginTop: 20 }}>
                <h3>Enter Delivery Details</h3>

                <input
                  placeholder="Your Name"
                  value={name}
                  onChange={handleNameChange}
                  style={{ width: "100%", marginBottom: 10 }}
                />

                <textarea
                  placeholder="Full Address"
                  value={address}
                  onChange={handleAddressChange}
                  style={{ width: "100%", marginBottom: 10 }}
                />

                <button onClick={handleOrder}
                  style={{
                    padding: "10px 20px",
                    background: "green",
                    color: "white",
                    border: "none",
                    borderRadius: "6px"
                  }}>
                  Continue to Payment
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}