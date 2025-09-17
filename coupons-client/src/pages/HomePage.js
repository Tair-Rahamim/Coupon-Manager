// Import React and hooks for state and side effects
import React, { useEffect, useState } from "react";

// Import custom API service to make HTTP requests
import API from "../services/api";

// Import component to display individual coupons
import CouponCard from "../components/CouponCard";

// Import user icon from react-icons
import { FaUserCircle } from "react-icons/fa";

// Import CSS styles for this page
import "./../styles/HomePage.css";

/**
 * HomePage component shows a list of coupons for the logged-in user.
 * It fetches the coupons from the server and displays them using CouponCard.
 */
function HomePage() {
  // State to store the list of coupons
  const [coupons, setCoupons] = useState([]);

  // Fetch coupons from the server when the component loads
  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const { data } = await API.get("/coupons"); // Get coupons from API
        setCoupons(data); // Save them in state
      } catch (err) {
        console.error(err); // Log any error
      }
    };
    fetchCoupons(); // Call the function
  }, []); // Run only once when the page loads

  // Render the page UI
  return (
    <div className="home-container">
      {/* Top bar with app title and user icon */}
      <div className="top-bar">
        <h1 className="app-title">SmartCoupons</h1>

      <h2>My Coupons</h2>
      
      </div>

      {/* Button to go to the Add Coupon page */}
      <button onClick={() => (window.location.href = "/add")}>
        + Add Coupon
      </button>

      {/* Display the list of coupons */}
      <div className="coupon-list">
        {coupons.map((coupon) => (
          <CouponCard key={coupon._id} coupon={coupon} />
        ))}
      </div>
    </div>
  );
}

// Export the component so it can be used in routing
export default HomePage;
