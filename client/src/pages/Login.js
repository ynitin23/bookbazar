import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../Api";
import "../styles/auth.css";

export default function Login() {

  const nav = useNavigate();
  const location = useLocation();
  const role = location.state?.role; // role selected from RoleSelect page

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {

    try {

      const res = await API.post("/auth/login", { email, password });

      const user = res.data.user;

      // ⭐ Prevent role mismatch
      if (role === "admin" && user.role !== "admin") {
        return setError("You are not an admin");
      }

      if (role === "user" && user.role === "admin") {
        return setError("Admin must login from Admin option");
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(user));

      // redirect based on role
      if (user.role === "admin")
        nav("/admin");
      else
        nav("/home");

    } catch {
      setError("Invalid email or password");
    }

  };

  return (
    <div className="auth-container">
      <div className="auth-box">

        <h2>
          {role === "admin" ? "Admin Login" : "BookBazar Login"}
        </h2>

        {/* ⭐ Show Admin Credentials */}
        {role === "admin" && (
          <div style={{
            background: "#fff3cd",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "5px",
            fontSize: "14px"
          }}>
            <b>Admin Credentials</b><br/>
            Email: trajratna23it@student.mes.ac.in <br/>
            Password: raj@123
          </div>
        )}

        <input
          type="email"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        {/* Change Role */}
        <div style={{ marginTop: 10 }}>
          <span
            style={{ cursor: "pointer", color: "#1e3c72", fontWeight: "bold" }}
            onClick={() => nav("/")}
          >
            ← Change Role
          </span>
        </div>

        {error && <div className="error-msg">{error}</div>}

        <div className="auth-link">
          Not registered?{" "}
          <span onClick={() => nav("/register")}>Create Account</span>
        </div>

      </div>
    </div>
  );
}