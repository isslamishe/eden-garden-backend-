const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: String,
  scheduled_date: { type: Date, required: true },
  type: { type: String, enum: ["crop", "animal", "general"], required: true },
  related_id: { type: mongoose.Schema.Types.ObjectId, refPath: "type" },
  is_completed: { type: Boolean, default: false },
  is_recurring: { type: Boolean, default: false },
  recurring_days: Number
}, { timestamps: true });

module.exports = mongoose.model("Reminder", ReminderSchema);
