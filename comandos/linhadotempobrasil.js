// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'linhadotempobrasil',aliases:[],description:'Linha do tempo da história do Brasil',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'🇧🇷 *LINHA DO TEMPO DO BRASIL*\n\n1500 — chegada dos portugueses (Cabral).\n1530–1822 — período colonial; ciclo do pau-brasil, açúcar, ouro.\n1808 — vinda da família real portuguesa.\n1822 — Independência (7 de setembro, D. Pedro I).\n1888 — Abolição da escravatura (Lei Áurea).\n1889 — Proclamação da República.\n1930–1945 — Era Vargas.\n1964–1985 — Ditadura militar.\n1988 — Constituição atual ("Constituição Cidadã").');
 } };
