/*
Responsável por receber as requisições relacionadas aos clientes,
chamar o serviço correspondente e devolver as respostas ao cliente.
*/

const clienteService = require('../services/clienteService');

// Cadastra um novo cliente.
async function criar(req, res) {
    try {
        const cliente = await clienteService.criar(req.body);

        return res.status(201).json({
            mensagem: 'Cliente cadastrado com sucesso!',
            cliente
        });

    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

// Lista todos os clientes.
async function listar(req, res) {
    try {
        const clientes = await clienteService.listar();

        return res.status(200).json(clientes);

    } catch (erro) {
        return res.status(500).json({
            mensagem: erro.message
        });
    }
}

// Busca um cliente pelo ID.
async function buscarPorId(req, res) {
    try {
        const cliente = await clienteService.buscarPorId(req.params.id);

        return res.status(200).json(cliente);

    } catch (erro) {
        return res.status(404).json({
            mensagem: erro.message
        });
    }
}

module.exports = { criar, listar, buscarPorId };