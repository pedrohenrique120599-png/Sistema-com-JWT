/*
Responsável por definir as rotas relacionadas
ao cadastro e à autenticação dos usuários.
*/

const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');

// Rota para cadastrar um usuário.
router.post('/cadastro', authController.cadastrar);

// Rota para realizar o login.
router.post('/login', authController.login);

module.exports = router;