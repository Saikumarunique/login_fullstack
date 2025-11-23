import React from "react";
import "./Style.css";

function Dashboard({ username }) {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-heading">Welcome, {username}!</h1>
      <p className="dashboard-text">
        You have successfully logged in. This is your dashboard page.
      </p>
      <div className="dashboard-box">
        <h3>Your Profile Summary</h3>
        <p><strong>Username:</strong> {username}</p>
        <p><strong>Status:</strong> Logged In</p>
      </div>
    </div>
  );
}

export default Dashboard;
