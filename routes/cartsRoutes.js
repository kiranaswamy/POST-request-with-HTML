const express = require('express');

const cartController = require('../controller/cartController')
let router = express.Router();



router.get('/', cartController.getCart);
router.post('/', cartController.postCart);


module.exports  = router