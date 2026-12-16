/*
Responsável por armazenar, cadastrar, listar, buscar,
atualizar e excluir os pedidos do sistema.
*/

// Armazena os pedidos e controla o próximo ID.
const pedidos = [];
let proximoId = 1;

// Cadastra um novo pedido.
function criar(dados) {
    const pedido = {
        id: proximoId++,
        ...dados
    };

    pedidos.push(pedido);

    return pedido;
}

// Retorna todos os pedidos cadastrados.
function listar() {
    return pedidos;
}

// Busca um pedido pelo ID.
function buscarPorId(id) {
   return pedidos.find(p => p.id === Number(id)); 
}

// Atualiza um pedido existente.
function atualizar(id, dados) {
    const indice = pedidos.findIndex(p => p.id === Number(id));

    if (indice === -1) {
        return null;
    }

    pedidos[indice] = {
        ...pedidos[indice],
        ...dados
    };

    return pedidos[indice];
}

// Exclui um pedido.
function excluir(id) {
    const indice = pedidos.findIndex(p => p.id === Number(id));

    if (indice === -1) {
        return null;
    }

    return pedidos.splice(indice, 1);
}

module.exports = {
    criar,
    listar,
    buscarPorId,
    atualizar,
    excluir
};