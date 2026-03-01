// Importamos express
const express = require('express');
const path = require('path');

// Creamos la aplicación
const app = express();
const PORT = 3000;

// Middleware para leer JSON
app.use(express.json());

// Servir archivos estáticos (HTML y CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Base de datos simulada
let users = [];

/**
 * REGISTRO DE USUARIO
 */
app.post('/register', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            error: "Usuario y contraseña son obligatorios"
        });
    }

    const userExists = users.find(user => user.username === username);

    if (userExists) {
        return res.status(400).json({
            error: "El usuario ya existe"
        });
    }

    users.push({ username, password });

    res.status(201).json({
        message: "Usuario registrado correctamente"
    });
});

/**
 * LOGIN
 */
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    const user = users.find(user =>
        user.username === username && user.password === password
    );

    if (user) {
        res.status(200).json({
            message: "Autenticación satisfactoria"
        });
    } else {
        res.status(401).json({
            error: "Error en la autenticación"
        });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});