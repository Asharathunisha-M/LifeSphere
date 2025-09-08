import React from "react";
import { FaSmile } from "react-icons/fa";
import "./Profile.css";

function ProfileView() {
  const username = localStorage.getItem("user") || "User";
  const email = localStorage.getItem("email") || "user@example.com";

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Profile</h2>
        <p><strong>Username:</strong> {username}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Emoji:</strong> <FaSmile color="#6c5ce7" /></p>
      </div>
    </div>
  );
}

export default ProfileView;
