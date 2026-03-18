const LoginModel = require('../models/loginModels');

class LoginController {

    /**
     * Maneja la petición de inicio de sesión
     */
    async login(req, res) {
        const { correo, contrasena } = req.body;

        // 1. Validación de campos vacíos
        if (!correo || !contrasena) {
            return res.status(400).json({
                ok: false,
                msg: 'Por favor, ingrese correo y contraseña.'
            });
        }

        try {
            // 2. Llamamos al modelo para verificar las credenciales
            const resultado = await LoginModel.verificarCredenciales(correo, contrasena);

            // 3. Si el modelo devuelve un error (usuario no existe o clave mal)
            if (resultado.error) {
                return res.status(401).json({
                    ok: false,
                    msg: resultado.error // "Usuario no encontrado" o "credenciales incorrectas"
                });
            }

            // 4. Si el login es exitoso
            // Aquí es donde normalmente crearías un Token (JWT) más adelante
            return res.status(200).json({
                ok: true,
                msg: 'Bienvenido al sistema del taller',
                usuario: resultado.usuario
            });

        } catch (error) {
            console.error('❌ Error en LoginController:', error);
            return res.status(500).json({
                ok: false,
                msg: 'Error interno del servidor al intentar iniciar sesión'
            });
        }
    }
}

module.exports = new LoginController();