// Import React and useState hook to manage component state
import React, { useState } from "react";

// Import custom API service to make HTTP requests
import API from "../services/api";

// Import modal component for sharing coupons
import ShareCouponModal from "./ShareCouponModal";

// Import CSS styles for this component
import "./../styles/CouponCard.css";

/**
 * CouponCard component shows a single coupon's details.
 * It lets the user edit, share, or delete the coupon.
 *
 * Props:
 * - coupon: an object with coupon data (name, code, amount, expiryDate, _id)
 */
function CouponCard({ coupon }) {
  // State to control if the Share modal is visible
  const [showShare, setShowShare] = useState(false);

  /**
   * Function to delete the coupon.
   * Shows a confirmation popup.
   * If confirmed, sends a DELETE request to the server.
   * Reloads the page after deletion.
   */
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) return;
    try {
      await API.delete(`/coupons/${coupon._id}`); // Send delete request
      window.location.reload(); // Refresh the page to update the list
    } catch (err) {
      console.error(err); // Log any error
    }
  };

  // Render the coupon card
  return (
    <div className="coupon-card">
      {/* Display coupon details */}
      <h3>{coupon.name}</h3>
      <p>Code: {coupon.code}</p>
      <p>Amount: {coupon.amount}</p>
      <p>Expiry: {new Date(coupon.expiryDate).toLocaleDateString()}</p>

      {/* Buttons for actions */}
      <div className="actions">
        {/* Edit button navigates to edit page */}
        <button onClick={() => (window.location.href = `/edit/${coupon._id}`)}>
          Edit
        </button>

        {/* Share button opens the modal */}
        <button onClick={() => setShowShare(true)}>Share</button>

        {/* Delete button triggers delete function */}
        <button onClick={handleDelete}>Delete</button>
      </div>

      {/* Show the Share modal if showShare is true */}
      {showShare && (
        <ShareCouponModal
          couponId={coupon._id}
          onClose={() => setShowShare(false)} // Close modal when done
        />
      )}
    </div>
  );
}

// Export the component so it can be used in other parts of the app
export default CouponCard;