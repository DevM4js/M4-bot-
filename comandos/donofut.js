// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Comando ESCONDIDO do dono: não aparece em menu nenhum nem na
// sugestão de comando parecido (oculto). Só o dono do bot usa.
const futebol = require('../utils/futebol');
module.exports = { name: 'donofut', aliases: ['futdono'], oculto: true, description: 'Só dono',
  run: (sock, msg, args) => futebol.cmdDonoFut(sock, msg, args) };
