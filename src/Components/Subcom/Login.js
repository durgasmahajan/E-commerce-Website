import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "./Subcomcss/Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      console.log("Logged in as:", user.username);
      // Optional: redirect if user is already logged in
      // navigate("/");
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    // Store user data in localStorage
    const userData = {
      username,
      email,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    alert(`✅ Welcome, ${username}!`);
    navigate("/"); // Navigate to home or dashboard
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login</h2>

        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />

        <button type="submit" className="login-button">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
