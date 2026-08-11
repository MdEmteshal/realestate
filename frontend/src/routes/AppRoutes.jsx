// routes/AppRoutes.jsx
// All page routes in one place. Some routes are protected (login required).
// Some are role-based: /dashboard is broker-only, /listings is buyer-only.

import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import BuyerListings from "../pages/BuyerListings";
import MyDeals from "../pages/MyDeals";
import BrokerDashboard from "../pages/BrokerDashboard";
import AddProperty from "../pages/AddProperty";
import Messages from "../pages/Messages";
import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Buyer only */}
      <Route
        path="/listings"
        element={
          <ProtectedRoute role="buyer">
            <BuyerListings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-deals"
        element={
          <ProtectedRoute role="buyer">
            <MyDeals />
          </ProtectedRoute>
        }
      />

      {/* Broker only */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute role="broker">
            <BrokerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/add-property"
        element={
          <ProtectedRoute role="broker">
            <AddProperty />
          </ProtectedRoute>
        }
      />

      {/* Both roles (login required) */}
      <Route
        path="/messages"
        element={
          <ProtectedRoute>
            <Messages />
          </ProtectedRoute>
        }
      />

      {/* Any unknown URL -> Home */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
