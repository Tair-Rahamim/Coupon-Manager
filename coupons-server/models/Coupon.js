const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true },
  amount: { type: Number, required: true },
  expiryDate: { type: Date, required: true },
  type: { type: String, required: true, enum: ["Coupon", "GiftCard", "Other"] },
  customType: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  sharedWith: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

module.exports = mongoose.model("Coupon", couponSchema);
