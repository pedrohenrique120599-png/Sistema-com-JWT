/*
Responsável por verificar o token JWT enviado pelo usuário,
permitindo o acesso somente quando ele for válido.
*/

const jwt = require('jsonwebtoken');

const CHAVE_SECRETA = 'minha_chave_secreta';



// Verifica se o usuário possui um token válido.
function autenticar(req, res, next) {

    // Obtém o token enviado no cabeçalho da requisição.
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            mensagem: 'Token não informado!'
        });
    }

    // Separa a palavra Bearer do token.
    const token = authHeader.split(' ')[1];

    try {

        // Verifica se o token é válido.
        const usuario = jwt.verify(token, CHAVE_SECRETA);

        // Disponibiliza os dados do usuário para a próxima função.
        req.usuario = usuario;

        return next();

    } catch (erro) {
        return res.status(401).json({
            mensagem: 'Token inválido ou expirado!'
        });
    }
}

module.exports = autenticar;