const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');

//routes
router.get('/', userController.getAllUsers);
router.post('/', userController.createUser);
router.put('/:id',userController.updateUser);
router.delete('/:id',userController.deleteUser);

// /-import the controller function call the function and make it as scalable

module.exports = router;