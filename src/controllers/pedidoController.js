/*
Responsável por receber as requisições relacionadas aos pedidos,
chamar o serviço correspondente e devolver as respostas ao cliente.
*/

const pedidoService = require('../services/pedidoService');

// Cadastra um novo pedido.
async function criar(req, res) {
    try {
        const pedido = await pedidoService.criar(req.body);

        return res.status(201).json({
            mensagem: 'Pedido cadastrado com sucesso!',
            pedido
        });

    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

// Lista todos os pedidos.
async function listar(req, res) {
    try {
        const pedidos = await pedidoService.listar();

        return res.status(200).json(pedidos);

    } catch (erro) {
        return res.status(500).json({
            mensagem: erro.message
        });
    }
}

// Busca um pedido pelo ID.
async function buscarPorId(req, res) {
    try {
        const pedido = await pedidoService.buscarPorId(req.params.id);

        return res.status(200).json(pedido);

    } catch (erro) {
        return res.status(404).json({
            mensagem: erro.message
        });
    }
}

// Atualiza um pedido.
async function atualizar(req, res) {
    try {
        const pedido = await pedidoService.atualizar(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            mensagem: 'Pedido atualizado com sucesso!',
            pedido
        });

    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

// Exclui um pedido.
async function excluir(req, res) {
    try {
        await pedidoService.excluir(req.params.id);

        return res.status(200).json({
            mensagem: 'Pedido excluído com sucesso!'
        });

    } catch (erro) {
        return res.status(404).json({
            mensagem: erro.message
        });
    }
}

module.exports = {
    criar,
    listar,
    buscarPorId,
    atualizar,
    excluir
};