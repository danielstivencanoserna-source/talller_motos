const Conexion = require('../database/conexion');

class ServiceOrderModel {
    constructor() {
        if (ServiceOrderModel.instance) {
            return ServiceOrderModel.instance;
        }
        this.db = Conexion;
        ServiceOrderModel.instance = this;
    }

    /**
     * Crea una nueva orden de servicio
     */
 async crearOrden(datos) {
    // 1. Extraemos los datos que vienen del JSON de Postman
    const { placa_moto, descripcion_falla, kilometraje, id_mecanico } = datos;

    // 2. La consulta SQL con los nombres EXACTOS de tu tabla (\d ordenes_servicio)
    const query = `
        INSERT INTO ordenes_servicio (
            placa_moto, 
            descripcion_falla, 
            kilometraje_actual, 
            id_mecanico,
            estado
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *;
    `;

    // 3. Mapeamos los valores (si kilometraje no viene, ponemos 0)
    const values = [
        placa_moto.toUpperCase(), 
        descripcion_falla, 
        kilometraje || 0, 
        id_mecanico,
        'Pendiente' // Estado inicial por defecto
    ];

    try {
        const result = await this.db.query(query, values);
        return result.rows[0];
    } catch (err) {
        console.error('❌ Error en el Modelo:', err.message);
        throw err;
    }
}

    /**
     * Actualiza el diagnóstico y el total de la orden
     */
    async actualizarOrden(id, datos) {
        const { diagnostico, estado, total_pagar } = datos;
        const query = `
            UPDATE ordenes_servicio 
            SET diagnostico = $1, estado = $2, total_pagar = $3 
            WHERE id_orden = $4 
            RETURNING *;
        `;
        const values = [diagnostico, estado, total_pagar, id];
        const result = await this.db.query(query, values);
        return result.rows[0];
    }
}

module.exports = new ServiceOrderModel();