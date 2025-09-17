// Import required modules
const express = require("express");
const router = express.Router(); // Create a new router instance
const User = require("../models/User"); // Import the User model
const jwt = require("jsonwebtoken"); // Import JSON Web Token for authentication
require("dotenv").config(); // Load environment variables from .env file

// Route for user registration
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body; // Extract user data from request body
  try {
    const user = new User({ name, email, password }); // Create a new User instance
    await user.save(); // Save the user to the database (password will be hashed via pre-save hook)

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    console.error(err); // Log any error to the console
    res.status(500).json({ message: "Server error" }); // Send error response
  }
});






// Route for user login
router.post("/login", async (req, res) => {
  const { email, password } = req.body; // Extract login credentials from request body
  try {
    const user = await User.findOne({ email }); // Find user by email
    if (!user) return res.status(400).json({ message: "Invalid credentials" }); // If user not found, send error

    const isMatch = await user.comparePassword(password); // Compare entered password with hashed password
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" }); // If password doesn't match, send error

    // Generate JWT token with user ID and secret key, expires in 1 day
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

    // Send token and user info (excluding password) in response
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email 
      } 
    });
  } catch (err) {
    console.error(err); // Log any error to the console
    res.status(500).json({ message: "Server error" }); // Send error response
  }
});

// Export the router to be used in the main app
module.exports = router;