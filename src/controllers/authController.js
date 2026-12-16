/*
Responsável por receber as requisições de cadastro e login,
chamar o serviço de autenticação e devolver as respostas ao cliente.
*/

const authService = require('../services/authService');

// Realiza o cadastro de um usuário.
async function cadastrar(req, res) {
    try {
        const { nome, email, senha } = req.body;

        const usuario = await authService.cadastrar(nome, email, senha);

        return res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso!',
            usuario
        });

    } catch (erro) {
        return res.status(400).json({
            mensagem: erro.message
        });
    }
}

// Realiza o login de um usuário.
async function login(req, res) {
    try {
        const { email, senha } = req.body;

        const token = await authService.login(email, senha);

        return res.status(200).json({
            mensagem: 'Login realizado com sucesso!',
            token
        });

    } catch (erro) {
        return res.status(401).json({
            mensagem: erro.message
        });
    }
}

module.exports = { cadastrar, login };