import React, { useState } from "react";
import "./Profile.css";

function ProfilePreferences() {
  const [theme, setTheme] = useState("light");

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Preferences</h2>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
        <p>Selected Theme: {theme}</p>
      </div>
    </div>
  );
}

export default ProfilePreferences;
