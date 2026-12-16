/*
Responsável por definir as rotas relacionadas
aos pedidos, protegendo o acesso com JWT.
*/

const express = require('express');
const router = express.Router();

const autenticar = require('../middlewares/authMiddleware');
const pedidoController = require('../controllers/pedidoController');

// Cadastra um pedido.
router.post('/pedidos', autenticar, pedidoController.criar);

// Lista todos os pedidos.
router.get('/pedidos', autenticar, pedidoController.listar);

// Busca um pedido pelo ID.
router.get('/pedidos/:id', autenticar, pedidoController.buscarPorId);

// Atualiza um pedido.
router.put('/pedidos/:id', autenticar, pedidoController.atualizar);

// Exclui um pedido.
router.delete('/pedidos/:id', autenticar, pedidoController.excluir);

module.exports = router;