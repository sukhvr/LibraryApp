const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ✅ Register User API
const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      className,
      section,
      rollNumber,
      gender,
      phone,
    } = req.body;

    // 1️⃣ Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, Email and Password are required",
      });
    }

    // 2️⃣ Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists with this email",
      });
    }

    // 3️⃣ Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4️⃣ Create New User
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,

      // Student fields only if role is student
      className: role === "student" ? className : "",
      section: role === "student" ? section : "",
      rollNumber: role === "student" ? rollNumber : "",
      gender: role === "student" ? gender : "other",
      phone: role === "student" ? phone : "",
    });

    res.status(201).json({
      message: "User Registered Successfully ✅",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Registering User",
      error: error.message,
    });
  }

};

// ✅ Login User API
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check email and password
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and Password are required",
      });
    }

    // 2️⃣ Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email or Password",
      });
    }

    // 3️⃣ Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Email or Password",
      });
    }

    // 4️⃣ Generate JWT Token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 5️⃣ Send response
    res.status(200).json({
      message: "Login Successful ✅",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Logging In",
      error: error.message,
    });
  }
};


module.exports = { registerUser, loginUser };
