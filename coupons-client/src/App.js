// Import React
import React from "react";

// Import routing components from react-router-dom
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import page components
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import AddEditCouponPage from "./pages/AddEditCouponPage";

// Import global styles
import "./App.css";

/**
 * App component is the main entry point of the application.
 * It sets up routing between different pages using React Router.
 */
function App() {
  return (
    <Router>
      <Routes>
        {/* Route for login page */}
        <Route path="/" element={<LoginPage />} />

        {/* Route for home page (after login) */}
        <Route path="/home" element={<HomePage />} />

        {/* Route for adding a new coupon */}
        <Route path="/add" element={<AddEditCouponPage mode="add" />} />

        {/* Route for editing an existing coupon by ID */}
        <Route path="/edit/:id" element={<AddEditCouponPage mode="edit" />} />
      </Routes>
    </Router>
  );
}

// Export the App component so it can be rendered in index.js
export default App;