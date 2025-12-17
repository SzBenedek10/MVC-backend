const router = require('express').Router();
const ctrl =require('../controllers/products.controllers');

router.post('/',ctrl.createProduct);

module.exports = Number;
