/*
Responsável por definir as rotas de clientes,
protegendo o acesso por meio do middleware JWT.
*/

const express = require('express');
const router = express.Router();

const autenticar = require('../middlewares/authMiddleware');
const clienteController = require('../controllers/clienteController');

// Cadastra um cliente (somente usuários autenticados).
router.post('/clientes', autenticar, clienteController.criar);

// Lista os clientes.
router.get('/clientes', autenticar, clienteController.listar);

// Busca um cliente pelo ID.
router.get('/clientes/:id', autenticar, clienteController.buscarPorId);

module.exports = router;