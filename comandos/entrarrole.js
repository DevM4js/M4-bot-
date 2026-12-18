// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const role = require('../utils/role');
module.exports = { name: 'entrarrole', aliases: ['confirmarrole', 'vourole', 'entrarorole'], description: 'Entrar no rolê pelo código: $entrarrole CODIGO',
 async run(sock, msg, args) { return role.entrar(sock, msg, args && args[0]); } };
