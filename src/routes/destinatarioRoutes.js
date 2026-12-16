/*
Responsável por definir as rotas relacionadas
aos destinatários, protegendo o acesso com JWT.
*/

const express = require('express');
const router = express.Router();

const autenticar = require('../middlewares/authMiddleware');
const destinatarioController = require('../controllers/destinatarioController');

// Cadastra um destinatário.
router.post('/destinatarios', autenticar, destinatarioController.criar);

// Lista todos os destinatários.
router.get('/destinatarios', autenticar, destinatarioController.listar);

// Busca um destinatário pelo ID.
router.get('/destinatarios/:id', autenticar, destinatarioController.buscarPorId);

module.exports = router;