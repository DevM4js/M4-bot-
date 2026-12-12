// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { enviarMenuPrincipal } = require('../utils/menuInterativo');
module.exports = { name:'menu', aliases:['ajuda','help','comandos'], description:'Menu principal',
 async run(sock,msg){ await enviarMenuPrincipal(sock,msg); } };
