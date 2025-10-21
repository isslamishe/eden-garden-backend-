const mongoose = require("mongoose");

const ChatMessageSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  chat_session_id: { type: mongoose.Schema.Types.ObjectId, ref: "ChatSession", required: true },
  message: { type: String, required: true },
  is_user: { type: Boolean, default: true },
  related_scan_id: { type: mongoose.Schema.Types.ObjectId, ref: "Scan" },
  is_delivered: { type: Boolean, default: true },
  is_read: { type: Boolean, default: false }
}, { timestamps: { createdAt: "timestamp", updatedAt: false } });
 const ChatMessage = mongoose.model("ChatMessage", ChatMessageSchema);
module.exports = {ChatMessage}
