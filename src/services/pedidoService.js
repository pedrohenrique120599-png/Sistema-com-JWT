/*
Responsável por executar as regras de negócio dos pedidos,
validando as operações e utilizando o Repository para acessar os dados.
*/

const pedidoRepository = require('../repositories/pedidoRepository');

// Cadastra um novo pedido.
function criar(dados) {

    // Verifica se os dados foram informados.
    if (!dados || Object.keys(dados).length === 0) {
        throw new Error('Informe os dados do pedido!');
    }

    return pedidoRepository.criar(dados);
}

// Lista todos os pedidos cadastrados.
function listar() {
    return pedidoRepository.listar();
}

// Busca um pedido pelo ID.
function buscarPorId(id) {

    const pedido = pedidoRepository.buscarPorId(Number(id));

    if (!pedido) {
        throw new Error('Pedido não encontrado!');
    }

    return pedido;
}

// Atualiza um pedido existente.
function atualizar(id, dados) {

    if (!dados || Object.keys(dados).length === 0) {
        throw new Error('Informe os dados para atualização!');
    }

    buscarPorId(id);

    return pedidoRepository.atualizar(Number(id), dados);
}

// Exclui um pedido.
function excluir(id) {

    buscarPorId(id);

    return pedidoRepository.excluir(Number(id));
}

module.exports = {
    criar,
    listar,
    buscarPorId,
    atualizar,
    excluir
};