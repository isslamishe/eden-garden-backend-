const {User} = require('../models/User.js')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const { validationResult } = require('express-validator');




const LoginWithToken = async (req, res) => {
  try {
    const user = req.user;
    console.log(user)
    if (!user) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
   
    const safeUser = {
      id: user._id,
      email: user.email,
    };

 
    res.status(200).json({
      msg: 'Authenticated successfully ✅',
      user: safeUser,
    });

  } catch (err) {
    console.error('Error while authenticating:', err);
    res.status(500).json({ msg: 'Server error during authentication', error: err.message });
  }
};








const Login = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log(errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const { password, email } = req.body;
    if (!password || !email)
      return res.status(400).json({ msg: "fill the information please" });

    const user = await User.findOne({ email }).select(" -password_hash");
    if (!user) return res.status(401).json({ msg: "User not found" });

    const userWithPassword = await User.findOne({ email });
    const isMatch = await bcrypt.compare(password, userWithPassword.password_hash);
    if (!isMatch) return res.status(401).json({ msg: "Wrong password" });

    const newToken = jwt.sign(
      { _id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.status(200).json({
      msg: `Welcome ${user.first_name} ${user.last_name}`,
      token: newToken,
      user, 
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ msg: "There's an error while login!" });
  }
};




const Signup = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
       console.log(errors.array())
      return res.status(400).json({ errors: errors.array() });
    }

    const data = req.body;

   
    if (!data.email || !data.password || !data.first_name || !data.first_name) {
      
      return res.status(400).json({ msg: "Missing required fields" });

    }

   
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
  
      return res.status(400).json({ msg: "There's already a user with this email" });

    }

    
    const hashedPassword = await bcrypt.hash(data.password, 10);

 
    const newUser = new User({
      email: data.email,
      first_name: data.first_name,
      last_name: data.last_name,
      phone_number: data.phone_number || null,
      profile_image_url: data.profile_image_url || null,
      date_of_birth: data.date_of_birth || null,
      bio: data.bio || "",
      role: data.role || "farmer",
      location: data.location || "",
      latitude: data.latitude || null,
      longitude: data.longitude || null,
      password_hash: hashedPassword,
      is_email_verified: false,
      is_active: true,
    });

    await newUser.save();

    console.log("✅ Added a new user:", newUser.email);
const newToken = jwt.sign({_id:newUser._id , email:newUser.email},process.env.JWT_SECRET,{expiresIn:'24h'})
    res.status(201).json({
      msg: "You have signed up successfully! Now you can log in.",
      user: {
        id: newUser._id,
        email: newUser.email,
        role: newUser.role,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
      },
      token:newToken
    });
  } catch (err) {
     
    console.error("❌ Error while signing up user:", err);
    res.status(500).json({ msg: "There was an error while signing up" });
  }
};





module.exports = {Login,Signup,LoginWithToken}