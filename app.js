const express = require('express');
const cors = require('cors');
const Config = require('./database/config');

// 1. IMPORTAR LAS RUTAS (Las "llamadas")
const authRoutes = require('./routes/authRoutes'); // Para Login y Registro
const motorcycleRoutes = require('./routes/motorcycleRoutes'); // PARA LAS MOTOS
const customerRoutes = require('./routes/customerRoutes'); // 1. Importar

require('./database/conexion');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 2. CONECTAR LAS RUTAS AL SERVIDOR (Los "pasillos")
app.use('/api/auth', authRoutes);         // Ejemplo: http://localhost:4444/api/auth/login
app.use('/api/motorcycles', motorcycleRoutes); // Ejemplo: http://localhost:4444/api/motorcycles/

// ... clientes
app.use('/api/customers', customerRoutes); // 2. Conectar

app.get('/', (req, res) => {
    res.send('Servidor del Taller de Motos OK 🏍️');
});

const PORT = Config.PORT || 3333;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});