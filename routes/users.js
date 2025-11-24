const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

// CREATE - Add a new user
router.post('/', UserController.createUser);

// READ - Get all users
//router.get('/', UserController.getAllUsers);

// READ - Get a single user by ID
router.get('/:id', UserController.getUserById);

// UPDATE - Update a user by ID
router.put('/:id', UserController.updateUser);

// DELETE - Delete a user by ID
router.delete('/:id', UserController.deleteUser);

module.exports = router;
