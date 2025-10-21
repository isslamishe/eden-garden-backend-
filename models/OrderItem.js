const mongoose = require("mongoose");

const OrderItemSchema = new mongoose.Schema({
  order_id: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
  product_id: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  product_name: { type: String, required: true },
  product_image_url: String,
  price: { type: mongoose.Schema.Types.Decimal128, required: true },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true }
});

module.exports = mongoose.model("OrderItem", OrderItemSchema);
