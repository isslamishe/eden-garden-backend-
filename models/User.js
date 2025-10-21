const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  phone_number: String,
  profile_image_url: String,
  date_of_birth: Date,
  bio: String,
  role: { type: String, enum: ["farmer", "expert", "admin", "buyer","seller"], default: "farmer" },
  location: String,
  latitude: { type: mongoose.Schema.Types.Decimal128 },
  longitude: { type: mongoose.Schema.Types.Decimal128 },
  is_email_verified: { type: Boolean, default: false },
  is_active: { type: Boolean, default: true },
  password_hash: { type: String, required: true },
}, { timestamps: true });

const User =  mongoose.model("User", UserSchema);

module.exports = {User}
