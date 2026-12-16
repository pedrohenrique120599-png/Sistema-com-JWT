/*
Responsável por receber as requisições relacionadas aos destinatários,
chamar o serviço correspondente e devolver as respostas ao cliente.
*/

const destinatarioService = require('../services/destinatarioService');

// Cadastra um novo destinatário.
async function criar(req, res) {
    try {
        const destinatario = await destinatarioService.criar(req.body);

        return res.status(201).json({
            mensagem: 'Destinatário cadastrado com sucesso!',
            destinatario
        });

    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

// Lista todos os destinatários.
async function listar(req, res) {
    try {
        const destinatarios = await destinatarioService.listar();

        return res.status(200).json(destinatarios);

    } catch (erro) {
        return res.status(500).json({
            mensagem: erro.message
        });
    }
}

// Busca um destinatário pelo ID.
async function buscarPorId(req, res) {
    try {
        const destinatario = await destinatarioService.buscarPorId(req.params.id);

        return res.status(200).json(destinatario);

    } catch (erro) {
        return res.status(404).json({
            mensagem: erro.message
        });
    }
}

module.exports = { criar, listar, buscarPorId };