const CustomerModel = require('../models/customerModel');

class CustomerController {
    async crear(req, res) {
        const { nombre, cedula, telefono } = req.body;

        if (!nombre || !cedula || !telefono) {
            return res.status(400).json({
                ok: false,
                msg: 'Nombre, cédula y teléfono son obligatorios.'
            });
        }

        try {
            const existe = await CustomerModel.buscarPorCedula(cedula);
            if (existe) {
                return res.status(400).json({
                    ok: false,
                    msg: 'Ya existe un cliente registrado con esa cédula.'
                });
            }

            const nuevoCliente = await CustomerModel.crearCliente(req.body);
            return res.status(201).json({
                ok: true,
                data: nuevoCliente
            });
        } catch (error) {
            return res.status(500).json({
                ok: false,
                msg: 'Error interno al registrar cliente.'
            });
        }
    }

    async listar(req, res) {
        try {
            const clientes = await CustomerModel.listarTodos();
            return res.json({ ok: true, data: clientes });
        } catch (error) {
            return res.status(500).json({ ok: false, msg: 'Error al obtener clientes.' });
        }
    }
}

module.exports = new CustomerController();