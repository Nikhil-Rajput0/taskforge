const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const ApiError = require("../utils/ApiError");

/**
 * @desc    Register a new user
 * @route   POST /api/v1/auth/register
 * @access  Public
 */
const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, "An account with this email already exists.");
  }

  // Only allow "admin" role via explicit seed/first-admin flow, not open registration
  const user = await User.create({
    name,
    email,
    password,
    role: role === "admin" ? "user" : "user",
  });

  const token = generateToken(user._id, user.role);

  res.status(201).json({
    success: true,
    message: "Account created successfully.",
    data: { user, token },
  });
});

/**
 * @desc    Log in an existing user
 * @route   POST /api/v1/auth/login
 * @access  Public
 */
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const token = generateToken(user._id, user.role);
  user.password = undefined;

  res.status(200).json({
    success: true,
    message: "Logged in successfully.",
    data: { user, token },
  });
});

/**
 * @desc    Get the currently authenticated user's profile
 * @route   GET /api/v1/auth/me
 * @access  Private
 */
const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: { user: req.user },
  });
});

module.exports = { register, login, getMe };
