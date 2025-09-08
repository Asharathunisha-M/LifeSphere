import React, { useState } from "react";
import "./Profile.css";

function ProfilePassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (password === confirm) {
      alert("Password changed successfully!");
    } else {
      alert("Passwords do not match!");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Change Password</h2>
        <form onSubmit={handleChangePassword}>
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          <button type="submit">Change Password</button>
        </form>
      </div>
    </div>
  );
}

export default ProfilePassword;
