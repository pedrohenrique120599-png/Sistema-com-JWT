
/*
Responsável por iniciar o servidor da API,
definindo a porta em que ele ficará disponível.
*/

// Importa a aplicação Express configurada no app.js.
const app = require('./src/app');

// Inicia o servidor na porta 3000.
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
