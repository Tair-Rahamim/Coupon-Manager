// Import React and useState hook to manage input state
import React, { useState } from "react";

// Import custom API service to send HTTP requests
import API from "../services/api";

// Import CSS styles for the modal
import "./../styles/ShareCouponModal.css";

/**
 * ShareCouponModal component shows a popup window
 * where the user can enter an email to share a coupon.
 *
 * Props:
 * - couponId: the ID of the coupon to be shared
 * - onClose: function to close the modal
 */
function ShareCouponModal({ couponId, onClose }) {
  // State to store the entered email address
  const [email, setEmail] = useState("");

  /**
   * Function to handle sharing the coupon.
   * Sends a POST request to the server with the email.
   * Shows a success or error message.
   */
  const handleShare = async () => {
    try {
      // Send the email to the server to share the coupon
      await API.post(`/coupons/share/${couponId}`, { email });

      // Show success message and close the modal
      alert("Coupon shared successfully!");
      onClose();
    } catch (err) {
      // Log error and show failure message
      console.error(err);
      alert("Failed to share coupon");
    }
  };

  // Render the modal UI
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Share Coupon</h3>

        {/* Input field for email */}
        <input
          type="email"
          placeholder="Enter user email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Buttons to share or close */}
        <div className="modal-actions">
          <button onClick={handleShare}>Share</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

// Export the component so it can be used in other parts of the app
export default ShareCouponModal;