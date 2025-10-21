const mongoose = require("mongoose");

const ChatSessionSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  createdAt:{type:Date ,default:Date.now()},
  is_active: { type: Boolean, default: true }
}, { timestamps: true });
const ChatSession = mongoose.model("ChatSession", ChatSessionSchema);

module.exports = {ChatSession}
