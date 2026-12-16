/*
Responsável por configurar a aplicação Express,
habilitar o recebimento de JSON e registrar as rotas da API.
*/

const express = require('express');

// Importa as rotas da API.
const authRoutes = require('./routes/authRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const destinatarioRoutes = require('./routes/destinatarioRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');

const app = express();

// Permite que o servidor receba dados em JSON.
app.use(express.json());

// Registra as rotas da API.
app.use('/', authRoutes);
app.use('/', clienteRoutes);
app.use('/', destinatarioRoutes);
app.use('/', pedidoRoutes);

module.exports = app;