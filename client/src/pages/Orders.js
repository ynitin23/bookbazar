import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import API from "../Api";

export default function Orders() {

  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // ===============================
  // PAYMENT FUNCTION
  // ===============================
  const payNow = async () => {

    if (cart.length === 0)
      return alert("Cart is empty");

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return alert("Please login again");

    // ⭐ Get name & address saved from Cart page
    const name = localStorage.getItem("orderName");
    const address = localStorage.getItem("orderAddress");

    if (!name || !address)
      return alert("Please enter name & address before payment");

    try {

      // 1️⃣ Create Razorpay order
      const res = await API.post("/orders/create-order", {
        amount: total,
      });

      const order = res.data;

      // ⭐ Format items correctly
      const items = cart.map(item => ({
        bookId: item._id,
        title: item.title,
        price: item.price,
        qty: item.qty
      }));

      const options = {
        key: "rzp_test_SHgZy6xv52bzLq",
        amount: order.amount,
        currency: "INR",
        name: "BookBazar",
        description: "Book Purchase",
        order_id: order.id,

        // ================= SUCCESS =================
        handler: async function (response) {

          try {

            await API.post("/orders/save", {
              userId: user.id,
              name,
              address,
              items,
              amount: total,
              paymentId: response.razorpay_payment_id,
              status: "SUCCESS",
            });

            alert("Payment Successful ✅ Order Saved!");

            clearCart();

            navigate("/history");

          } catch (err) {
            console.log(err);
            alert("Order save failed ❌");
          }
        },

        modal: {
          ondismiss: function () {
            alert("Payment Cancelled ❌");
          }
        }
      };

      if (!window.Razorpay) {
        alert("Razorpay not loaded");
        return;
      }

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.log(err);
      alert("Payment Failed ❌");
    }
  };

  // ===============================
  // UI
  // ===============================
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(120deg,#1e3c72,#2a5298)",
      paddingBottom: "60px"
    }}>
      <Navbar />

      <div style={{
        maxWidth: "800px",
        margin: "40px auto",
        background: "white",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
      }}>

        <h2 style={{ color: "#1e3c72" }}>Your Cart</h2>

        {cart.length === 0 && (
          <p style={{ color: "gray" }}>Cart is empty</p>
        )}

        {cart.map(item => (
          <div key={item._id} style={{
            padding: "10px 0",
            borderBottom: "1px solid #eee"
          }}>
            <b>{item.title}</b> — ₹{item.price} × {item.qty}
          </div>
        ))}

        {cart.length > 0 && (
          <>
            <h3 style={{ marginTop: 20 }}>
              Total: ₹{total}
            </h3>

            <button
              onClick={payNow}
              style={{
                marginTop: 20,
                padding: "12px 25px",
                background: "#1e3c72",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px"
              }}
            >
              Pay with Razorpay 💳
            </button>
          </>
        )}

      </div>
    </div>
  );
}