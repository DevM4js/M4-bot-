// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const role = require('../utils/role');
module.exports = { name: 'roles', aliases: ['listarole', 'listaroles', 'verrole', 'confirmadosrole'], description: 'Rolês do grupo e confirmados: $roles [CODIGO]',
 async run(sock, msg, args) { return role.listar(sock, msg, args && args[0]); } };
