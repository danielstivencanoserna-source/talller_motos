const express = require('express');
const router = express.Router();
const motorcycleController = require('../controllers/motorcycleController');

// Ruta para registrar moto
router.post('/', motorcycleController.registrarMoto);

// Ruta para ver motos de un cliente
router.get('/cliente/:id', motorcycleController.listarPorCliente);

module.exports = router;