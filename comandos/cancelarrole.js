// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const role = require('../utils/role');
module.exports = { name: 'cancelarrole', aliases: ['apagarrole'], description: 'Cancelar rolê (quem criou/ADM): $cancelarrole CODIGO',
 async run(sock, msg, args) { return role.cancelar(sock, msg, args && args[0]); } };
