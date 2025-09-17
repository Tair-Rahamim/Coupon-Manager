// Import React and useState hook to manage form and mode
import React, { useState } from "react";

// Import custom API service to send HTTP requests
import API from "../services/api";

// Import CSS styles for the login page
import "./../styles/LoginPage.css";

/**
 * LoginPage component allows users to log in or register.
 * It switches between login and registration modes.
 */
function LoginPage() {
  // State to store form input values
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  // State to toggle between login and register modes
  const [isRegister, setIsRegister] = useState(false);

  // Handle input changes and update form state
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /**
   * Handle form submission.
   * Sends login or register request based on mode.
   * If successful, saves token and redirects to home page.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Choose endpoint based on mode
      const endpoint = isRegister ? "/auth/register" : "/auth/login";

      // Send form data to server
      const { data } = await API.post(endpoint, form);

      // If token is returned, save it and redirect
      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "/home";
      }
    } catch (err) {
      console.log("Form data:", form);

      console.error(err); // Log error
      alert(err.response?.data?.message || "Authentication failed");
 // Show error message
    }
  };

  // Render the login/register form
  return (
    <div className="login-container">
      {/* App name as a big centered title */}
      <h1 className="app-title">Smart Coupons</h1>


      <h2>{isRegister ? "Register" : "Login"}</h2>
      <form onSubmit={handleSubmit}>
        {/* Show name input only in register mode */}
        {isRegister && (
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />
        )}

        {/* Email input */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        {/* Password input */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {/* Submit button */}
        <button type="submit">{isRegister ? "Register" : "Login"}</button>
      </form>

      {/* Toggle between login and register modes */}
      <p onClick={() => setIsRegister(!isRegister)} className="switch-link">
        {isRegister
          ? "Already have an account? Login"
          : "Don't have an account? Register"}
      </p>
    </div>
  );
}

// Export the component so it can be used in routing
export default LoginPage;