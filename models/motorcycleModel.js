const Conexion = require('../database/conexion');

class MotorcycleModel {
    constructor() {
        if (MotorcycleModel.instance) {
            return MotorcycleModel.instance;
        }
        this.db = Conexion;
        MotorcycleModel.instance = this;
    }

    /**
     * Registra una nueva moto vinculada a un cliente
     */
    async crearMoto(datos) {
        const { placa, marca, modelo, anio, color, cilindraje, cliente_id } = datos;

        const query = `
            INSERT INTO motos (placa, marca, modelo, anio, color, cilindraje, cliente_id)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *;
        `;

        const values = [placa.toUpperCase(), marca, modelo, anio, color, cilindraje, cliente_id];

        try {
            const result = await this.db.query(query, values);
            return result.rows[0];
        } catch (err) {
            console.error('❌ Error en MotorcycleModel.crearMoto:', err.message);
            throw err;
        }
    }

    /**
     * Busca todas las motos de un cliente específico
     */
    async buscarPorCliente(cliente_id) {
        const query = `SELECT * FROM motos WHERE cliente_id = $1;`;
        try {
            const result = await this.db.query(query, [cliente_id]);
            return result.rows;
        } catch (err) {
            console.error('❌ Error al buscar motos del cliente:', err.message);
            throw err;
        }
    }

    /**
     * Busca una moto por su placa
     */
    async buscarPorPlaca(placa) {
        const query = `SELECT * FROM motos WHERE placa = $1;`;
        try {
            const result = await this.db.query(query, [placa.toUpperCase()]);
            return result.rows[0] || null;
        } catch (err) {
            console.error('❌ Error al buscar por placa:', err.message);
            throw err;
        }
    }
}

module.exports = new MotorcycleModel();