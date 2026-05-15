const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../utils/sendEmail');

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already in use' });
    }

    // Generate 6-digit code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

    const user = await User.create({
      name,
      email,
      password,
      verificationCode
    });

    try {
      await sendEmail({
        email: user.email,
        subject: 'Verification Code for TaskTracker',
        message: `Your verification code is: ${verificationCode}`
      });

      res.status(201).json({
        message: 'Registration successful. Please check your email for verification code.',
        email: user.email
      });
    } catch (error) {
      console.error('Email sending failed:', error.message);
      // If email fails, delete user so they can try again
      await User.findByIdAndDelete(user._id);
      return res.status(500).json({ message: `Email could not be sent: ${error.message}` });
    }
  } catch (error) {
    next(error);
  }
};

const verifyEmail = async (req, res, next) => {
  try {
    const { email, code } = req.body;

    const user = await User.findOne({ email, verificationCode: code });

    if (!user) {
      return res.status(400).json({ message: 'Invalid verification code or email' });
    }

    user.isVerified = true;
    user.verificationCode = null;
    await user.save();

    res.json({
      message: 'Email verified successfully',
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar
      }
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    if (!user.isVerified) {
      return res.status(403).json({ message: 'Please verify your email first' });
    }

    return res.json({
      message: 'Login successful',
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar
      }
    });
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res) => {
  res.json({ user: req.user });
};

module.exports = { register, verifyEmail, login, getMe };
