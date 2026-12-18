// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const eleicao = require('../utils/eleicao');
module.exports = { name: 'titulodeeleitor', aliases: ['tituloeleitor', 'meutitulo'], description: 'Cria e mostra seu título de eleitor do grupo: foto, nome, número, zona e seção (fica salvo)',
  run: (sock, msg, args) => eleicao.cmdTituloEleitor(sock, msg, args) };
