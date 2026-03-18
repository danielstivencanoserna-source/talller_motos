const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');

router.post('/', customerController.crear);
router.get('/', customerController.listar);

module.exports = router;