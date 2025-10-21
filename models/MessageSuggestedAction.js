const mongoose = require("mongoose");

const MessageSuggestedActionSchema = new mongoose.Schema({
  message_id: { type: mongoose.Schema.Types.ObjectId, ref: "ChatMessage", required: true },
  action_text: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("MessageSuggestedAction", MessageSuggestedActionSchema);
