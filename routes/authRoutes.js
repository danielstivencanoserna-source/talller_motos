const express = require('express');
const router = express.Router();
const loginController = require('../controllers/loginController');
const registerController = require('../controllers/registerController');
const motorcycleController = require('../controllers/motorcycleController');

// Ruta para iniciar sesión
router.post('/login', loginController.login);

// Ruta para registrar personal del taller
router.post('/register', registerController.crear);

// 3. Listar personal (GET) - ESTA ES LA QUE NECESITAS
router.get('/users', registerController.listar);


module.exports = router;