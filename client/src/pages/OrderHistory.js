import React, { useEffect, useState } from "react";
import API from "../Api";
import Navbar from "../components/Navbar";
import "../styles/orderHistory.css";

export default function OrderHistory() {

  const [orders, setOrders] = useState([]);

  const loadOrders = () => {

    const userId = localStorage.getItem("userId");

    if (!userId) return;

    API.get("/orders?userId=" + userId)
       .then(res => setOrders(res.data))
       .catch(err => console.log(err));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const cancelOrder = async (id) => {

    if (!window.confirm("Cancel this order?")) return;

    await API.put("/orders/cancel/" + id);

    loadOrders();
  };

  return (
    <div className="order-page">
      <Navbar />

      <div className="order-container">
        <h2 className="order-title">📦 Order History</h2>

        {orders.length === 0 && (
          <p className="no-orders">No orders yet</p>
        )}

        {orders.map(o => (
          <div key={o._id} className="order-card">

            <div className="order-header">
              <span className="order-status">
                Status: {o.status}
              </span>

              <span className="order-total">
                ₹{o.amount}
              </span>
            </div>

            <div style={{ marginBottom: 10 }}>
              <b>Name:</b> {o.name}<br/>
              <b>Address:</b> {o.address}
            </div>

            <div className="order-items">
              {o.items.map((i,idx) => (
                <div key={idx}>
                  {i.title} × {i.qty}
                </div>
              ))}
            </div>

            {o.status !== "CANCELLED" && (
              <button
                onClick={() => cancelOrder(o._id)}
                style={{
                  marginTop: 10,
                  padding: "6px 12px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px"
                }}
              >
                Cancel Order
              </button>
            )}

          </div>
        ))}
      </div>
    </div>
  );
}