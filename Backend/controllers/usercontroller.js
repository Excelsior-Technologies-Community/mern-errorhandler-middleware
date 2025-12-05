const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");
const CustomError = require("../utils/CustomError");

// Get all users
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({});
  if (!users || users.length === 0) {
    throw new CustomError("No users found", 404);
  }
  res.json(users);
});

// Get user by ID
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new CustomError("User not found", 404);
  res.json(user);
});

// Create new user
const createUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) throw new CustomError("User already exists", 400);
  const user = await User.create({ name, email, password });
  res.status(201).json(user);
});

// Delete user
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw new CustomError("User not found", 404);
  await user.remove();
  res.json({ message: "User removed" });
});

module.exports = {
  getUsers,
  getUserById,
  createUser,
  deleteUser,
};
