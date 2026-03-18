const UserModel = require('../models/registerUserModels'); // Ruta actualizada al modelo del taller

class registerController {
    /**
     * Maneja el registro de personal del taller (Admin/Mecánico)
     */
    async crear(req, res) {
        // Añadimos 'rol' a la desestructuración
        const { documento, nombres, telefono, correo, contrasena, rol } = req.body;

        // 1. Validación de campos obligatorios
        if (!documento || !nombres || !correo || !contrasena) {
            return res.status(400).json({
                ok: false,
                msg: 'Documento, nombres, correo y contraseña son obligatorios.'
            });
        }

        try {
            // 2. Verificar si el correo ya existe
            const usuarioExistente = await UserModel.buscarPorCorreo(correo);
            if (usuarioExistente) {
                return res.status(400).json({
                    ok: false,
                    msg: 'Este correo electrónico ya está registrado en el sistema.'
                });
            }

            // 3. Llamar al modelo del taller para insertar
            // El modelo se encarga de hashear la contraseña
            const nuevoUsuario = await UserModel.crearUsuario({
                documento,
                nombres,
                telefono,
                correo,
                contrasena,
                rol // 'admin' o 'mecanico'
            });

            // 4. Respuesta exitosa (sin devolver la contraseña)
            return res.status(201).json({
                ok: true,
                msg: 'Usuario del taller registrado con éxito',
                data: nuevoUsuario
            });

        } catch (error) {
            console.error('❌ Error en UserController.crear:', error);
            return res.status(500).json({
                ok: false,
                msg: 'Error interno al intentar registrar el usuario'
            });
        }
    }

    /**
     * Lista a todo el personal registrado en el taller
     */
    async listar(req, res) {
        try {
            const personal = await UserModel.listarPersonal();
            return res.json({
                ok: true,
                count: personal.length,
                data: personal
            });
        } catch (error) {
            console.error('❌ Error en registerControler.listar:', error);
            return res.status(500).json({
                ok: false,
                msg: 'No se pudo obtener la lista de personal'
            });
        }
    }
}

// Exportamos la instancia única
module.exports = new registerController();