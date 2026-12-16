/*
Responsável por executar as regras de negócio dos clientes,
validando as operações e utilizando o Repository para acessar os dados.
*/

const clienteRepository = require('../repositories/clienteRepository');

// Cadastra um novo cliente.
function criar(dados) {

    // Verifica se os dados foram informados.
    if (!dados || Object.keys(dados).length === 0) {
        throw new Error('Informe os dados do cliente!');
    }

    return clienteRepository.criar(dados);
}

// Lista todos os clientes cadastrados.
function listar() {
    return clienteRepository.listar();
}

// Busca um cliente pelo ID.
function buscarPorId(id) {

    const cliente = clienteRepository.buscarPorId(Number(id));

    if (!cliente) {
        throw new Error('Cliente não encontrado!');
    }

    return cliente;
}

module.exports = { criar, listar, buscarPorId };