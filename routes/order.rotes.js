const router = require('express').Router();
const ctrl =require('../controllers/order.controllers');

router.post('/', ctrl.createOrders);
router.get('/user/:id/products', ctrl.createOrders);