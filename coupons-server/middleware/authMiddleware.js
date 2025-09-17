// Import the jsonwebtoken library for token verification
const jwt = require("jsonwebtoken");

// Load environment variables from the .env file (e.g., JWT_SECRET)
require("dotenv").config();

/**
 * Authentication middleware to protect routes.
 * Verifies the JWT token from the Authorization header.
 * If valid, attaches the decoded user info to req.user.
 * If invalid or missing, responds with 401 Unauthorized.
 */
const authMiddleware = (req, res, next) => {
  // Get the Authorization header from the request
  const authHeader = req.headers.authorization;

  // If no Authorization header is present, deny access
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  // Extract the token from the header (format: "Bearer <token>")
  const token = authHeader.split(" ")[1];

  // If token is missing after "Bearer", deny access
  if (!token) return res.status(401).json({ message: "Invalid token" });

  try {
    // Verify the token using the secret key from environment variables
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the decoded user info to the request object
    req.user = decoded;

    // Proceed to the next middleware or route handler
    next();
  } catch (err) {
    // If token verification fails, deny access
    res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

// Export the middleware to be used in protected routes
module.exports = authMiddleware;