const Conexion = require('../database/conexion');
const bcrypt = require('bcrypt');

class registerUserModels {
    constructor() {
        if (registerUserModels.instance) {
            return registerUserModels.instance;
        }
        this.db = Conexion;
        registerUserModels.instance = this;
    }

    /**
     * Registra un empleado o administrador del taller
     */
    async crearUsuario(datos) {
        const { documento, nombres, telefono, correo, contrasena, rol } = datos;

        try {
            // Hashear la contraseña para seguridad
            const saltRounds = 10;
            const hashedPass = await bcrypt.hash(contrasena, saltRounds);

            const query = `
                INSERT INTO usuarios (documento, nombres, telefono, correo, contrasena, rol)
                VALUES ($1, $2, $3, $4, $5, $6)
                RETURNING documento, nombres, correo, rol;
            `;

            const values = [documento, nombres, telefono, correo, hashedPass, rol || 'mecanico'];

            const result = await this.db.query(query, values);
            return result.rows[0];
        } catch (err) {
            console.error('❌ Error en registerUserModels.crearUsuario:', err.message);
            throw err;
        }
    }

    /**
     * Buscar para Login o validación de existencia
     */
    async buscarPorCorreo(correo) {
        const query = `SELECT * FROM usuarios WHERE correo = $1;`;
        try {
            const result = await this.db.query(query, [correo]);
            return result.rows[0] || null;
        } catch (err) {
            console.error('❌ Error al buscar por correo:', err.message);
            throw err;
        }
    }

    /**
     * Listar personal del taller
     */
    async listarPersonal() {
        const query = `SELECT documento, nombres, telefono, correo, rol FROM usuarios ORDER BY nombres ASC;`;
        try {
            const result = await this.db.query(query);
            return result.rows;
        } catch (err) {
            console.error('❌ Error al listar personal:', err.message);
            throw err;
        }
    }
}

module.exports = new registerUserModels();