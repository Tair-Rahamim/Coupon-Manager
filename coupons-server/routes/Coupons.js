// Import required modules
const express = require("express");
const router = express.Router(); // Create a new router instance
const Coupon = require("../models/Coupon"); // Import the Coupon model
const authMiddleware = require("../middleware/authMiddleware"); // Import authentication middleware

// ==============================
// POST /add - Add a new coupon
// ==============================
router.post("/add", authMiddleware, async (req, res) => {
  try {
    // Extract coupon data from request body
    const { name, code, amount, expiryDate, type, customType } = req.body;
    const createdBy = req.user.id; // Get user ID from authenticated request

    // Validate customType if type is "Other"
    if (type === "Other" && (!customType || customType.trim() === "")) {
      return res.status(400).json({ message: "customType is required when type is 'Other'" });
    }

    // Create and save new coupon
    const newCoupon = new Coupon({ name, code, amount, expiryDate, type, customType, createdBy });
    await newCoupon.save();

    // Respond with success and the created coupon
    res.status(201).json({ message: "Coupon added successfully", coupon: newCoupon });
  } catch (err) {
    console.error(err); // Log error
    res.status(500).json({ message: "Server error" }); // Respond with server error
  }
});

// =======================================================
// GET / - Retrieve all coupons created by or shared with user
// =======================================================
router.get("/", authMiddleware, async (req, res) => {
  try {
    // Find coupons where user is creator or recipient
    const coupons = await Coupon.find({
      $or: [
        { createdBy: req.user.id },
        { sharedWith: req.user.id }
      ]
    });

    // Respond with list of coupons
    res.json(coupons);
  } catch (err) {
    console.error(err); // Log error
    res.status(500).json({ message: "Server error" }); // Respond with server error
  }
});

// ========================================
// PUT /:id - Update a coupon by its ID
// ========================================
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    // Extract updated coupon data from request body
    const { name, code, amount, expiryDate, type, customType } = req.body;

    // Find coupon by ID
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) return res.status(404).json({ message: "Coupon not found" });

    // Check if user is allowed to edit (creator or shared recipient)
    if (!coupon.createdBy.equals(req.user.id) && !coupon.sharedWith.includes(req.user.id)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // Update coupon fields
    coupon.name = name;
    coupon.code = code;
    coupon.amount = amount;
    coupon.expiryDate = expiryDate;
    coupon.type = type;
    coupon.customType = customType;

    // Save updated coupon
    await coupon.save();

    // Respond with success and updated coupon
    res.json({ message: "Coupon updated successfully", coupon });
  } catch (err) {
    console.error(err); // Log error
    res.status(500).json({ message: "Server error" }); // Respond with server error
  }
});

// ========================================
// DELETE /:id - Delete a coupon by its ID
// ========================================
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    // Find coupon by ID
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) return res.status(404).json({ message: "Coupon not found" });

    // Only creator can delete the coupon
    if (!coupon.createdBy.equals(req.user.id)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // Remove coupon from database
    //await coupon.remove();
    await Coupon.findByIdAndDelete(req.params.id);


    // Respond with success message
    res.json({ message: "Coupon deleted successfully" });
  } catch (err) {
    console.error(err); // Log error
    res.status(500).json({ message: "Server error" }); // Respond with server error
  }
});

// Export the router to be used in the main app
module.exports = router;

// ========================================
// POST /share/:id - Share a coupon with another user by email
// ========================================
router.post("/share/:id", authMiddleware, async (req, res) => {
  try {
    const couponId = req.params.id;
    const { email } = req.body;
    // Find the user by email
    const User = require("../models/User");
    const recipient = await User.findOne({ email });
    if (!recipient) {
      return res.status(404).json({ message: "Recipient not found" });
    }

    //Finfd the coupon
    const coupon = await Coupon.findById(couponId);
    if (!coupon) {
      return res.status(404).json({ message: "Coupon not found" });
    }

    //validate that only the creator can share
    if (!coupon.createdBy.equals(req.user.id)) {
      return res.status(403).json({ message: "Forbidden" });
    }

    //add the user to the sharedWith list if not already exists
    if (!coupon.sharedWith.includes(recipient._id)) {
      coupon.sharedWith.push(recipient._id);
      await coupon.save();
    }

    res.json({ message: "Coupon shared successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});