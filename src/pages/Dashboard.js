import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
import {
  FaTasks,
  FaToolbox,
  FaBriefcase,
  FaComments,
  FaMoneyBillWave,
  FaUser,
  FaSignOutAlt,
  FaSearch,
  FaBell,
  FaCog,
  FaEdit,
  FaLock,
  FaDoorOpen,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();
  const username = localStorage.getItem("user") || "User";

  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notifications = [
    "Task 'Finish Project' due today",
    "New message from John",
    "Finance report updated",
  ];

  const modules = [
    { name: "Productivity", path: "/productivity", icon: <FaTasks className="icon-white" /> },
    { name: "Utility Toolkit", path: "/utility", icon: <FaToolbox className="icon-white" /> },
    { name: "Career Toolkit", path: "/career", icon: <FaBriefcase className="icon-white" /> },
    { name: "Community Board", path: "/community", icon: <FaComments className="icon-white" /> },
    { name: "Finance Tracker", path: "/finance", icon: <FaMoneyBillWave className="icon-white" /> },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") alert("Searching for: " + searchQuery);
    setSearchQuery("");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">LifeSphere</h2>
        <ul>
          {modules.map((mod, i) => (
            <li key={i}>
              <button
                onClick={() => navigate(mod.path)}
                className="sidebar-button"
              >
                {mod.icon} {mod.name}
              </button>
            </li>
          ))}
          <li>
            <button onClick={() => navigate("/profile/view")} className="sidebar-button">
              <FaUser className="icon-white" /> Profile
            </button>
          </li>
          <li>
            <button onClick={handleLogout} className="sidebar-button">
              <FaSignOutAlt className="icon-white" /> Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Topbar */}
      <div className="topbar">
        <div className="top-left">
          <form onSubmit={handleSearch} className="search-wrapper">
            <FaSearch className="icon-white" />
            <input
              type="text"
              placeholder="Search..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>

        <div className="top-right">
          {/* Notifications */}
          <div style={{ position: "relative" }}>
            <button
              className="icon-button"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <FaBell className="icon-white" />
              <span className="badge">{notifications.length}</span>
            </button>
            {showNotifications && (
              <div className="dropdown">
                {notifications.map((n, i) => (
                  <div key={i} className="dropdown-item">
                    {n}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Settings */}
          <div style={{ position: "relative" }}>
            <button
              className="icon-button"
              onClick={() => setShowSettings(!showSettings)}
            >
              <FaCog className="icon-white" />
            </button>
            {showSettings && (
              <div className="dropdown">
                <div className="dropdown-item">Settings 1</div>
                <div className="dropdown-item">Settings 2</div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div style={{ position: "relative" }}>
            <div
              className="profile-pic-wrapper"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <FaUser className="icon-white" />
            </div>
            {showProfileMenu && (
              <div className="dropdown profile-dropdown">
                <div
                  className="dropdown-item"
                  onClick={() => navigate("/profile/view")}
                >
                  <FaUser className="icon-white" /> View Profile
                </div>
                <div
                  className="dropdown-item"
                  onClick={() => navigate("/profile/edit")}
                >
                  <FaEdit className="icon-white" /> Edit Profile
                </div>
                <div
                  className="dropdown-item"
                  onClick={() => navigate("/profile/password")}
                >
                  <FaLock className="icon-white" /> Change Password
                </div>
                <div
                  className="dropdown-item"
                  onClick={() => navigate("/profile/preferences")}
                >
                  <FaCog className="icon-white" /> Preferences
                </div>
                <div className="dropdown-item logout-item" onClick={handleLogout}>
                  <FaDoorOpen className="icon-white" /> Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <h1>Welcome, {username}!</h1>
        <p>Select a module to get started</p>
        <div className="cards-container">
          {modules.map((mod, i) => (
            <div key={i} className="card" onClick={() => navigate(mod.path)}>
              <div className="card-icon">{mod.icon}</div>
              <div className="card-name">{mod.name}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Dashboard;
