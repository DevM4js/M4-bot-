// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'estadosmateria',aliases:[],description:'Estados físicos da matéria e mudanças',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🧊 *ESTADOS DA MATÉRIA*\n\n*Sólido*: forma e volume definidos (gelo).\n*Líquido*: volume definido, forma do recipiente (água).\n*Gasoso*: ocupa todo o espaço (vapor).\nMudanças: fusão (sólido→líquido), solidificação (líquido→sólido), vaporização (líquido→gás), condensação (gás→líquido), sublimação (sólido→gás direto, ex.: naftalina/gelo seco).');
 } };
