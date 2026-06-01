const User = require("../models/User");
const bcrypt = require("bcrypt");
const otpGenerator = require("otp-generator");
const transporter = require("../config/mail");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

const hashedPassword = await bcrypt.hash(password, 10);
const otp = otpGenerator.generate(6, {
  upperCaseAlphabets: false,
  lowerCaseAlphabets: false,
  specialChars: false
});


const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
const user = await User.create({
  name,
  email,
  password: hashedPassword,
  role,
  otp,
  otpExpiry
});

await transporter.sendMail({
  from: process.env.MAIL_USER,
  to: email,
  subject: "OTP Verification",
  text: `Your OTP is ${otp}`
});

    res.status(201).json({
      message: "User registered",
      user
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (user.otp !== otp) {
      return res.status(400).json({
        message: "Invalid OTP"
      });
    }

    if (user.otpExpiry < new Date()) {
      return res.status(400).json({
        message: "OTP expired"
      });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    res.json({
      message: "Email verified"
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }
    
    console.log("entered password:", password)
    console.log("db password:", user.password)
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    if (!user.isVerified) {
      return res.status(500).json({
        message: "Please verify email first"
      });
    }

    console.log("before token")
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "5d" }
    );

    res.json({
      message: "Login successful",
      token
    });

    console.log(token)

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = { registerUser, verifyOTP, loginUser };