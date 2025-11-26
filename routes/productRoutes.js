const express = require('express');

let router = express.Router();

const productController = require('../controller/productController')

router.get('/', productController.getProduct);

router.post('/', productController.postProduct);

router.get('/:id', productController.getallProductsById);


module.exports  = router;