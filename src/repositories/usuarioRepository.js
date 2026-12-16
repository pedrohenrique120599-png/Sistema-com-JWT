
/*
Responsável por armazenar, cadastrar e buscar
os usuários do sistema.
*/

// Array que armazena os usuários.
const usuarios = [];

// Controla o próximo ID disponível.
let proximoId = 1;

// Cadastra um novo usuário.
function criar(dados) {
    const usuario = {
        id: proximoId++,
        nome: dados.nome,
        email: dados.email,
        senha: dados.senha
    };

    usuarios.push(usuario);

    return usuario;
}

// Busca um usuário pelo e-mail.
function buscarPorEmail(email) {
    return usuarios.find(u => u.email === email);
}

// Exporta as funções.
module.exports = {
    criar,
    buscarPorEmail
};
