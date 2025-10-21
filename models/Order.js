const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  subtotal: { type: mongoose.Schema.Types.Decimal128, required: true },
  tax: { type: mongoose.Schema.Types.Decimal128, default: 0.0 },
  shipping: { type: mongoose.Schema.Types.Decimal128, default: 0.0 },
  total: { type: mongoose.Schema.Types.Decimal128, required: true },
  status: {
    type: String,
    enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"],
    default: "pending"
  },
  shipping_address: { type: String, required: true },
  notes: String,
  order_date: { type: Date, default: Date.now },
  estimated_delivery_date: Date,
  actual_delivery_date: Date,
  tracking_number: String
}, { timestamps: true });

module.exports = mongoose.model("Order", OrderSchema);
