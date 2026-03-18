const MotorcycleModel = require('../models/motorcycleModel');

class MotorcycleController {
    async registrarMoto(req, res) {
        const { placa, marca, modelo, cliente_id } = req.body;

        // Validación básica
        if (!placa || !marca || !modelo || !cliente_id) {
            return res.status(400).json({
                ok: false,
                msg: 'Placa, marca, modelo y ID del cliente son obligatorios.'
            });
        }

        try {
            // Verificar si la placa ya existe
            const existe = await MotorcycleModel.buscarPorPlaca(placa);
            if (existe) {
                return res.status(400).json({
                    ok: false,
                    msg: 'Esta placa ya está registrada en el sistema.'
                });
            }

            const nuevaMoto = await MotorcycleModel.crearMoto(req.body);

            return res.status(201).json({
                ok: true,
                msg: 'Moto registrada exitosamente',
                data: nuevaMoto
            });
        } catch (error) {
            return res.status(500).json({
                ok: false,
                msg: 'Error al registrar la moto'
            });
        }
    }

    async listarPorCliente(req, res) {
        const { id } = req.params;
        try {
            const motos = await MotorcycleModel.buscarPorCliente(id);
            return res.json({ ok: true, data: motos });
        } catch (error) {
            return res.status(500).json({ ok: false, msg: 'Error al obtener motos' });
        }
    }
}

module.exports = new MotorcycleController();