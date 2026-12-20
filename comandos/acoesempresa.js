// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $acoesempresa: Ações de empresas fictícias: comprar/vender, preço muda todo dia
// Lógica em utils/frente4.js (frente 4 da meta 2K).
const frente4 = require('../utils/frente4');
module.exports = { name: 'acoesempresa', aliases: [], description: 'Ações de empresas fictícias: comprar/vender, preço muda todo dia',
  async run(sock, msg, args) { return frente4.handlers.acoesempresa(sock, msg, args); } };
