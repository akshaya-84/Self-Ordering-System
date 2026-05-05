import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Admin.StylePage.css'

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    alert("Successfully logged in!")
    navigate('/orders')
  };

  return (
    <div className="login-card">
      <h2 className="login-title">Admin Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          className="input-field"
          placeholder="Enter Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className="input-field"
          placeholder="Enter Admin Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="submit-button" >
          login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
