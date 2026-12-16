/*
Responsável por executar as regras de negócio dos destinatários,
validando as operações e utilizando o Repository para acessar os dados.
*/

const destinatarioRepository = require('../repositories/destinatarioRepository');

// Cadastra um novo destinatário.
function criar(dados) {

    // Verifica se os dados foram informados.
    if (!dados || Object.keys(dados).length === 0) {
        throw new Error('Informe os dados do destinatário!');
    }

    return destinatarioRepository.criar(dados);
}

// Lista todos os destinatários cadastrados.
function listar() {
    return destinatarioRepository.listar();
}

// Busca um destinatário pelo ID.
function buscarPorId(id) {

    const destinatario = destinatarioRepository.buscarPorId(Number(id));

    if (!destinatario) {
        throw new Error('Destinatário não encontrado!');
    }

    return destinatario;
}

module.exports = { criar, listar, buscarPorId };