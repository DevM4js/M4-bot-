// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $uuid: gera UUID v4 aleatorio.
const { responder } = require('../utils/header');
const crypto = require('crypto');
module.exports = { name: 'uuid', aliases: ['geraruuid','guid'], description: 'Gera um UUID v4 aleatorio',
 async run(sock, msg, args) {
  const qtd = Math.min(10, Math.max(1, parseInt(args[0]) || 1));
  const lista = [];
  for (let i = 0; i < qtd; i++) lista.push('🆔 ' + crypto.randomUUID());
  await responder(sock, msg.key.remoteJid, msg, '🆔 *UUID GERADO*\n━━━━━━━━━━━━━━━\n' + lista.join('\n'));
 } };
