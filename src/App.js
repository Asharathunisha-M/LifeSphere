import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Productivity from "./modules/productivity/TodoList";
import UtilityToolkit from "./modules/utility/UtilityToolkit";
import CareerToolkit from "./modules/career/CareerToolkit";
import CommunityBoard from "./modules/community/CommunityBoard";
import FinanceTracker from "./modules/finance/FinanceTracker";
import ProfileView from "./pages/profile/ProfileView";
import ProfileEdit from "./pages/profile/ProfileEdit";
import ProfilePassword from "./pages/profile/ProfilePassword";
import ProfilePreferences from "./pages/profile/ProfilePreferences";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  const isLoggedIn = !!localStorage.getItem("user");

  return (
    <Router>
      <Routes>
        {/* Root redirects */}
        <Route
          path="/"
          element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* Modules */}
        <Route
          path="/productivity"
          element={
            <PrivateRoute>
              <Productivity />
            </PrivateRoute>
          }
        />
        <Route
          path="/utility"
          element={
            <PrivateRoute>
              <UtilityToolkit />
            </PrivateRoute>
          }
        />
        <Route
          path="/career"
          element={
            <PrivateRoute>
              <CareerToolkit />
            </PrivateRoute>
          }
        />
        <Route
          path="/community"
          element={
            <PrivateRoute>
              <CommunityBoard />
            </PrivateRoute>
          }
        />
        <Route
          path="/finance"
          element={
            <PrivateRoute>
              <FinanceTracker />
            </PrivateRoute>
          }
        />

        {/* Profile Pages */}
        <Route
          path="/profile/view"
          element={
            <PrivateRoute>
              <ProfileView />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile/edit"
          element={
            <PrivateRoute>
              <ProfileEdit />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile/password"
          element={
            <PrivateRoute>
              <ProfilePassword />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile/preferences"
          element={
            <PrivateRoute>
              <ProfilePreferences />
            </PrivateRoute>
          }
        />

        {/* 404 Fallback */}
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
