/*
Responsável por armazenar, cadastrar, listar e buscar
os clientes do sistema.
*/

// Armazena os clientes e controla o próximo ID.
const clientes = [];
let proximoId = 1;

// Cadastra um novo cliente.
function criar(dados) {
    const cliente = {
        id: proximoId++,
        ...dados
    };

    clientes.push(cliente);

    return cliente;
}

// Retorna todos os clientes cadastrados.
function listar() {
    return clientes;
}

// Busca um cliente pelo ID.
function buscarPorId(id) {
    return clientes.find(c => c.id === id);
}

module.exports = { criar, listar, buscarPorId };