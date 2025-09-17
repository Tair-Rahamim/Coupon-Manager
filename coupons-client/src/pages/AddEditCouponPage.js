// Import React and hooks for state and side effects
import React, { useState, useEffect } from "react";

// Import useParams to get URL parameters (like coupon ID)
import { useParams } from "react-router-dom";

// Import custom API service for HTTP requests
import API from "../services/api";

// Import CSS styles for the form
import "./../styles/AddEditCouponPage.css";

/**
 * AddEditCouponPage component shows a form to add or edit a coupon.
 *
 * Props:
 * - mode: "add" to create a new coupon, "edit" to update an existing one
 */
function AddEditCouponPage({ mode }) {
  // Get coupon ID from URL if editing
  const { id } = useParams();

  // State to store form data
  const [form, setForm] = useState({
    name: "",
    code: "",
    amount: "",
    expiryDate: "",
    type: "Coupon",
    customType: "",
  });

  // Load coupon data from server if in edit mode
  useEffect(() => {
    if (mode === "edit" && id) {
      API.get(`/coupons/${id}`)
        .then(({ data }) => setForm(data)) // Fill form with existing data
        .catch((err) => console.error("Failed to fetch coupon:", err));
    }
  }, [mode, id]);

  // Handle input changes and update form state
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Handle form submission.
   * Sends POST or PUT request based on mode.
   * Redirects to home page after saving.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mode === "add") {
        await API.post("/coupons/add", form); // Create new coupon
      } else {
        await API.put(`/coupons/${id}`, form); // Update existing coupon
      }
      window.location.href = "/home"; // Redirect after success
    } catch (err) {
      console.error("Failed to save coupon:", err.response?.data || err.message);
      alert(`Failed to save coupon: ${err.response?.data?.message || err.message}`);
    }
  };

  // Render the form UI
  return (
    <div className="form-container">
      <h2>{mode === "add" ? "Add Coupon" : "Edit Coupon"}</h2>
      <form onSubmit={handleSubmit}>
        {/* Coupon name input */}
        <input
          type="text"
          name="name"
          placeholder="Coupon Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        {/* Coupon code input */}
        <input
          type="text"
          name="code"
          placeholder="Coupon Code"
          value={form.code}
          onChange={handleChange}
          required
        />

        {/* Amount input */}
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          required
        />

        {/* Expiry date input */}
        <input
          type="date"
          name="expiryDate"
          value={form.expiryDate ? form.expiryDate.split("T")[0] : ""}
          onChange={handleChange}
          required
        />

        {/* Type selection */}
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="Coupon">Coupon</option>
          <option value="GiftCard">Gift Card</option>
          <option value="Other">Other</option>
        </select>

        {/* Custom type input shown only if type is "Other" */}
        {form.type === "Other" && (
          <input
            type="text"
            name="customType"
            placeholder="Custom Type"
            value={form.customType}
            onChange={handleChange}
            required
          />
        )}

        {/* Submit and cancel buttons */}
        <button type="submit">Save</button>
        <button type="button" onClick={() => (window.location.href = "/home")}>
          Cancel
        </button>
      </form>
    </div>
  );
}

// Export the component to be used in routing
export default AddEditCouponPage;