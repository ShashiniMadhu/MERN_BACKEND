const express = require('express');
const router = express.Router();
//importing model
const UserModel = require('../Model/UserModel');
//importing controller
const UserControllers = require('../Controller/UserControllers');


router.get('/', UserControllers.getAllUsers);

//exporting router
module.exports = router;