const mongoose = require('mongoose');
const User = require('../models/user');

// GET /api/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/users
const createUser = async (req, res) => {
  try {
    console.log('Request body:', req.body);

    // Validate email presence before creating
    if (!req.body.email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: error.message });
  }
};

// PUT /api/users/:id
const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    // Extract only the phone field (optional, for safety)
    const updateData = {};
    if (req.body.phone) {
      updateData.phone = req.body.phone;
    }

    const updated = await User.findByIdAndUpdate(id, updateData, { new: true });

    if (!updated) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(updated);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

// DELETE /api/users/:id/phone
const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const updated = await User.findByIdAndUpdate(
      id,
      { $unset: { phone: "" } },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: "Phone number deleted", user: updated });
  } catch (error) {
    console.error(error);
    next(error);
  }
};



module.exports = {
  getAllUsers,
  createUser,
  updateUser,
    deleteUser

};
