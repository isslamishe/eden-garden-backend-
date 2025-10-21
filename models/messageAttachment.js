const mongoose = require("mongoose");

const MessageAttachmentSchema = new mongoose.Schema({
  message_id: { type: mongoose.Schema.Types.ObjectId, ref: "ChatMessage", required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ["image", "document", "audio"], required: true },
  url: { type: String, required: true },
  size: Number,
  mime_type: String
}, { timestamps: true });

module.exports = mongoose.model("MessageAttachment", MessageAttachmentSchema);
