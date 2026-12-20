// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'conectivosredacao',aliases:[],description:'Conectivos pra redação por função',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'📝 *CONECTIVOS PRA REDAÇÃO*\n\n*Adição*: além disso, ademais, outrossim\n*Contraste*: entretanto, contudo, todavia, no entanto\n*Causa*: porque, visto que, uma vez que, devido a\n*Consequência*: portanto, logo, por conseguinte, assim\n*Exemplificação*: por exemplo, como, a exemplo de\n*Conclusão*: em suma, enfim, diante do exposto\n*Prioridade*: primeiramente, em primeiro lugar\n_Varie: repetir "além disso" em todo parágrafo derruba a nota de coesão._');
 } };
