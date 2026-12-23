
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const sendEmail = require('../utils/sendEmail');

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: '30d' }
  );
};

// Register User
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Name, email and password are required'
      });
    }

    // Check whether user already exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: 'User already exists'
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // Email content
    const message = `
      Welcome to ShopNest, ${name}!

      Thank you for registering on our platform.

      Your one-time verification/discount OTP is: ${otp}
    `;

    // FIX: Pass three separate arguments
    try {
      await sendEmail(
        user.email,
        'Welcome to ShopNest - Your OTP',
        message
      );
    } catch (emailError) {
      console.error('Registration email failed:', emailError.message);

      // User was already created, so report email status honestly.
      return res.status(201).json({
        message: 'Account created, but the email could not be sent. Please try resending it.',
        emailSent: false,
        _id: user._id,
        name: user.name,
        email: user.email
      });
    }

    // Return success response
    return res.status(201).json({
      message: 'User registered successfully. Email sent.',
      emailSent: true,
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });

  } catch (error) {
    console.error('Registration error:', error.message);

    return res.status(500).json({
      message: error.message
    });
  }
};

// Login User
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      });
    }

    const user = await User.findOne({ email });

    if (
      user &&
      (await bcrypt.compare(password, user.password))
    ) {
      return res.status(200).json({
        message: 'Login successful',
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    }

    return res.status(401).json({
      message: 'Invalid email or password'
    });

  } catch (error) {
    console.error('Login error:', error.message);

    return res.status(500).json({
      message: error.message
    });
  }
};

// Get All Users
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    return res.status(200).json(users);

  } catch (error) {
    console.error('Get users error:', error.message);

    return res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUsers
};
