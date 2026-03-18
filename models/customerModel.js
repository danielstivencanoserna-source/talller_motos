const Conexion = require('../database/conexion');

class CustomerModel {
    constructor() {
        if (CustomerModel.instance) {
            return CustomerModel.instance;
        }
        this.db = Conexion;
        CustomerModel.instance = this;
    }

    /**
     * Registra un nuevo cliente en el taller
     */
    async crearCliente(datos) {
        const { nombre, cedula, telefono, email, direccion } = datos;

        const query = `
            INSERT INTO clientes (nombre, cedula, telefono, email, direccion)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *;
        `;

        const values = [nombre, cedula, telefono, email, direccion];

        try {
            const result = await this.db.query(query, values);
            return result.rows[0];
        } catch (err) {
            console.error('❌ Error en CustomerModel.crearCliente:', err.message);
            throw err;
        }
    }

    /**
     * Busca un cliente por su cédula (Documento de identidad)
     */
    async buscarPorCedula(cedula) {
        const query = `SELECT * FROM clientes WHERE cedula = $1;`;
        try {
            const result = await this.db.query(query, [cedula]);
            return result.rows[0] || null;
        } catch (err) {
            console.error('❌ Error al buscar cliente por cédula:', err.message);
            throw err;
        }
    }

    /**
     * Lista todos los clientes registrados
     */
    async listarTodos() {
        const query = `SELECT * FROM clientes ORDER BY nombre ASC;`;
        try {
            const result = await this.db.query(query);
            return result.rows;
        } catch (err) {
            console.error('❌ Error al listar clientes:', err.message);
            throw err;
        }
    }
}

module.exports = new CustomerModel();