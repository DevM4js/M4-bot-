// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'sistemacirculatorio',aliases:[],description:'Sistema circulatório: coração e vasos',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
return responder(sock,jid,msg,'❤️ *SISTEMA CIRCULATÓRIO*\n\nCoração bombeia sangue por artérias (saem do coração), veias (voltam) e capilares (trocas com as células).\n*Pequena circulação*: coração → pulmões → coração (oxigena).\n*Grande circulação*: coração → corpo todo → coração (entrega oxigênio/nutrientes).\nSangue: plasma + hemácias (oxigênio) + leucócitos (defesa) + plaquetas (coagulação).');
 } };
