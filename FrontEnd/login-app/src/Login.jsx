import React, { useState } from "react";
import "./Style.css";

function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await fetch("http://localhost:9090/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      if (response.ok) {
        // Expecting backend response: { username: "John", salary: 55000 }
        setUser(data.username);
      } else {
        setError(data.message || "Invalid username or password");
      }
    } catch (err) {
      setError("Server not responding. Try again later.");
    }
  };

  return (
    <div className="login-container">
      <h2 className="heading">Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <label className="login-label">Username</label>
        <input
          className="login-input"
          type="text"
          value={username}
          placeholder="Enter username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <label className="login-label">Password</label>
        <input
          className="login-input"
          type="password"
          value={password}
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-button" type="submit">
          Login
        </button>
      </form>
      {error && <p className="login-error">{error}</p>}
    </div>
  );
}

export default Login;
