const express = require('express');
const router = express.Router();
const serviceOrderController = require('../controllers/serviceOrderController');

router.post('/abrir', serviceOrderController.abrirOrden);
router.put('/finalizar/:id', serviceOrderController.finalizarOrden);

module.exports = router;