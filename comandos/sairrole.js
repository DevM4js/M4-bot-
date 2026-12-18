// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const role = require('../utils/role');
module.exports = { name: 'sairrole', aliases: ['desconfirmarrole'], description: 'Sair do rolê: $sairrole [CODIGO]',
 async run(sock, msg, args) { return role.sair(sock, msg, args && args[0]); } };
