const express = require('express');
const cors = require('cors');
const Config = require('./database/config');

// 1. IMPORTAR LAS RUTAS (Las "llamadas")
const authRoutes = require('./routes/authRoutes'); // Para Login y Registro
const motorcycleRoutes = require('./routes/motorcycleRoutes'); // PARA LAS MOTOS
const customerRoutes = require('./routes/customerRoutes'); // 1. Importar
const serviceRoutes = require('./routes/serviceRoutes');

require('./database/conexion');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. CONECTAR LAS RUTAS AL SERVIDOR
app.use('/api/auth', authRoutes);         // Ejemplo: http://localhost:4444/api/auth/login
app.use('/api/motorcycles', motorcycleRoutes); // Ejemplo: http://localhost:4444/api/motorcycles/
app.use('/api/services', serviceRoutes);

// ... clientes
app.use('/api/customers', customerRoutes); // 2. Conectar

app.get('/', (req, res) => {
    res.send('Servidor del Taller de Motos OK 🏍️');
});

const PORT = Config.PORT || 3333;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});