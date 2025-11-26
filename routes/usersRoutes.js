const express = require('express');

let router = express.Router();
const userController = require('../controller/userController');

router.get('/', userController.getuser);

router.post('/', userController.postUser);

router.get('/:id', userController.getallUsersById);


module.exports  = router