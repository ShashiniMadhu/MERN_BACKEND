const express = require('express');
const router = express.Router();
//importing model
const UserModel = require('../Model/UserModel');
//importing controller
const UserControllers = require('../Controller/UserControllers');


router.get('/', UserControllers.getAllUsers);
router.post('/', UserControllers.addUsers);
router.get('/:id', UserControllers.getById);
router.put('/:id', UserControllers.updateUser);
router.delete('/:id', UserControllers.deleteUser);

//exporting router
module.exports = router;