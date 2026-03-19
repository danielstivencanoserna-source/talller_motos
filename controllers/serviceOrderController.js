const ServiceOrderModel = require('../models/serviceOrderModel');

class ServiceOrderController {
    async abrirOrden(req, res) {
        // 1. Asegúrate de capturar también el id_mecanico aquí
        const { placa_moto, descripcion_falla, kilometraje, id_mecanico } = req.body;

        // 2. Validación más estricta
        if (!placa_moto || !descripcion_falla || !id_mecanico) {
            return res.status(400).json({
                ok: false,
                msg: 'Placa, descripción e ID del mecánico son obligatorios.'
            });
        }

        try {
            const nuevaOrden = await ServiceOrderModel.crearOrden(req.body);
            return res.status(201).json({
                ok: true,
                msg: 'Orden de servicio abierta correctamente',
                data: nuevaOrden
            });
        } catch (error) {
            console.error('❌ ERROR REAL:', error.message); // Esto saldrá en tu terminal de VS Code
            return res.status(500).json({
                ok: false,
                msg: 'Error al abrir la orden.',
                detalle: error.message // <--- Esto te dirá el error exacto en Postman
            });
        }
    }

    async finalizarOrden(req, res) {
        const { id } = req.params;
        try {
            const ordenActualizada = await ServiceOrderModel.actualizarOrden(id, req.body);
            return res.json({ ok: true, msg: 'Orden actualizada', data: ordenActualizada });
        } catch (error) {
            return res.status(500).json({ ok: false, msg: 'Error al actualizar orden.' });
        }
    }
}

module.exports = new ServiceOrderController();