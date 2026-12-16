/*
Responsável por realizar o cadastro e o login dos usuários,
criptografando as senhas e gerando o token JWT.
*/

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const usuarioRepository = require('../repositories/usuarioRepository');

const CHAVE_SECRETA = 'minha_chave_secreta';

// Cadastra um novo usuário.
async function cadastrar(nome, email, senha) {

    // Verifica se já existe um usuário com esse e-mail.
    const usuarioExistente = usuarioRepository.buscarPorEmail(email);

    if (usuarioExistente) {
        throw new Error('E-mail já cadastrado!');
    }

    // Criptografa a senha antes de armazená-la.
    const senhaHash = await bcrypt.hash(senha, 10);

    // Salva o usuário no repositório.
    const usuario = usuarioRepository.criar({
        nome,
        email,
        senha: senhaHash
    });

    // Retorna os dados sem mostrar a senha.
    return {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
    };
}

// Realiza o login do usuário.
async function login(email, senha) {

    // Busca o usuário pelo e-mail.
    const usuario = usuarioRepository.buscarPorEmail(email);

    if (!usuario) {
        throw new Error('E-mail ou senha inválidos!');
    }

    // Compara a senha digitada com a senha criptografada.
    const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

    if (!senhaCorreta) {
        throw new Error('E-mail ou senha inválidos!');
    }

    // Gera um token JWT para o usuário.
    const token = jwt.sign(
        { id: usuario.id, email: usuario.email },
        CHAVE_SECRETA,
        { expiresIn: '1h' }
    );

    return token;
}

module.exports = { cadastrar, login };