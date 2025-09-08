import React, { useState } from "react";
import "./Profile.css";

function ProfileEdit() {
  const [username, setUsername] = useState(localStorage.getItem("user") || "");
  const [email, setEmail] = useState(localStorage.getItem("email") || "");

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem("user", username);
    localStorage.setItem("email", email);
    alert("Profile updated!");
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Edit Profile</h2>
        <form onSubmit={handleSave}>
          <input
            type="text"
            value={username}
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="email"
            value={email}
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Save</button>
        </form>
      </div>
    </div>
  );
}

export default ProfileEdit;
