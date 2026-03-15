import React, { useState } from "react";
import API from "../Api";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/auth.css";

export default function VerifyOTP() {

  const nav = useNavigate();
  const loc = useLocation();

  const [email, setEmail] = useState(loc.state?.email || "");
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");

  const verify = async () => {
    if (!email || !otp)
      return setMsg("Enter email and OTP");

    try {
      await API.post("/auth/verify", { email, otp });

      setMsg("Email Verified ✅");
      setTimeout(() => nav("/"), 1200);

    } catch {
      setMsg("Wrong OTP ❌");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-box">

        <h2>📧 Verify Your Email</h2>

        <input
          type="email"
          value={email}
          placeholder="Enter Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter OTP"
          onChange={e => setOtp(e.target.value)}
        />

        <button onClick={verify}>
          Verify OTP
        </button>

        {msg && <div className="error-msg">{msg}</div>}

        <div className="auth-link">
          Back to Login?{" "}
          <span onClick={() => nav("/")}>
            Click Here
          </span>
        </div>

      </div>
    </div>
  );
}
  