import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Api";
import "../styles/auth.css";

export default function Register() {

  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  // ===============================
  // NAME VALIDATION FUNCTION
  // ===============================
  const handleNameChange = (e) => {
    const value = e.target.value;

    // Allow only letters and space
    if (/^[A-Za-z ]*$/.test(value)) {
      setName(value);
      setMsg("");
    } else {
      setMsg("Name must contain only letters");
    }
  };

  // ===============================
  // REGISTER FUNCTION
  // ===============================
  const handleRegister = async () => {

    if (!name || !email || !password)
      return setMsg("Fill all fields");

    // Double check name
    if (!/^[A-Za-z ]+$/.test(name))
      return setMsg("Name must contain only letters");

    try {

      await API.post("/auth/register", {
        name,
        email,
        password
      });

      setMsg("OTP sent to email ✅");

      // Redirect to OTP page
      setTimeout(() => {
        nav("/verify", { state: { email } });
      }, 1200);

    } catch (err) {

      if (err.response?.data?.error)
        setMsg(err.response.data.error);
      else
        setMsg("User already exists ❌");
    }
  };

  // ===============================
  // UI
  // ===============================
  return (
    <div className="auth-container">

      <div className="auth-box">

        <h2>📚 BookBazar Register</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={handleNameChange}
        />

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

        <button onClick={handleRegister}>
          Register
        </button>

        {msg && <div className="error-msg">{msg}</div>}

        <div className="auth-link">
          Already registered?{" "}
          <span onClick={() => nav("/")}>
            Login Here
          </span>
        </div>

      </div>
    </div>
  );
}