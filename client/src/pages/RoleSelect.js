import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/role.css";

export default function RoleSelect() {

  const nav = useNavigate();

  return (
    <div className="role-container">

      <h1 className="title">📚 Welcome to BookBazar</h1>
      <p className="subtitle">Select how you want to continue</p>

      <div className="role-cards">

        {/* USER CARD */}
        <div
          className="role-card"
          onClick={() => nav("/login", { state: { role: "user" } })}
        >
          <div className="icon">👤</div>
          <h2>User</h2>
          <p>Browse and purchase books</p>
        </div>

        {/* ADMIN CARD */}
        <div
          className="role-card"
          onClick={() => nav("/login", { state: { role: "admin" } })}
        >
          <div className="icon">🛠️</div>
          <h2>Admin</h2>
          <p>Manage books</p>
        </div>

      </div>

    </div>
  );
}
