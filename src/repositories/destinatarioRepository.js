/*
Responsável por armazenar, cadastrar, listar e buscar
os destinatários do sistema.
*/

// Armazena os destinatários e controla o próximo ID.
const destinatarios = [];
let proximoId = 1;

// Cadastra um novo destinatário.
function criar(dados) {
    const destinatario = {
        id: proximoId++,
        ...dados
    };

    destinatarios.push(destinatario);

    return destinatario;
}

// Retorna todos os destinatários cadastrados.
function listar() {
    return destinatarios;
}

// Busca um destinatário pelo ID.
function buscarPorId(id) {
    return destinatarios.find(d => d.id === id);
}

module.exports = { criar, listar, buscarPorId };