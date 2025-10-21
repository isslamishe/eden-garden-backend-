const { User } = require("../models/User.js");
const cloudinary = require('cloudinary').v2;

require('dotenv').config();

const multer = require('multer');



const storage = multer.memoryStorage();
const upload = multer({ storage });

cloudinary.config();



const ShowUsers = async (req, res) => {
  try {

    const users = await User.find().lean();
    res.status(200).json({ msg: " Users fetched successfully", users });
  } catch (err) {
    console.error(" Error fetching users:", err);
    res.status(500).json({ msg: "Error getting users", error: err.message });
  }
};


const ShowUserById = async (req, res) => {
  try {
    const userId = req.params.id
    const user = await User.find({_id:userId}).select('role bio date_of_birth profile_image_url phone_number last_name first_name ').lean();

    res.status(200).json({ msg: " User fetched successfully" , user });
  } catch (err) {
    console.error(" Error fetching users:", err);
    res.status(500).json({ msg: "Error getting user", error: err.message });
  }
};


const AddUser = async (req, res) => {
  try {
    const userData = req.body;

   
    if (!userData.email || !userData.first_name || !userData.last_name) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const user = new User({
      id: userData.id ,
      email: userData.email,
      first_name: userData.first_name,
      last_name: userData.last_name,
      phone_number: userData.phone_number || "",
      profile_image_url: userData.profile_image_url || "",
      date_of_birth: userData.date_of_birth || null,
      bio: userData.bio || "",
      role: userData.role || "farmer",
      location: userData.location || "",
      latitude: userData.latitude || null,
      longitude: userData.longitude || null,
      is_email_verified: userData.is_email_verified || false,
      is_active: userData.is_active !== undefined ? userData.is_active : true,
    });

    await user.save();
    res.status(201).json({ msg: "✅ User added successfully", user });
  } catch (err) {
    console.error("❌ Error adding user:", err);
    res.status(500).json({ msg: "Error adding user", error: err.message });
  }
};


const DeleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.status(200).json({ msg: "✅ User deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting user:", err);
    res.status(500).json({ msg: "Error deleting user", error: err.message });
  }
};


const UpdateUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const updatedData = req.body;

    if(updatedData.password_hash) return res.status(400).json({msg:'you cant change password here hacker'})


    const updatedUser = await User.findByIdAndUpdate(userId, updatedData, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.status(200).json({ msg: "✅ User updated successfully", user: updatedUser });
  } catch (err) {
    console.error("❌ Error updating user:", err);
    res.status(500).json({ msg: "Error updating user", error: err.message });
  }
};





module.exports = { ShowUsers, AddUser, DeleteUser, UpdateUser ,ShowUserById };
