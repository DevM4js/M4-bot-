// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'poligonosnome',aliases:[],description:'Nome do polígono pelo número de lados',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$poligonosnome 5');
const n=parseInt(t);
const nomes={3:'triângulo',4:'quadrilátero',5:'pentágono',6:'hexágono',7:'heptágono',8:'octógono',9:'eneágono',10:'decágono',11:'undecágono',12:'dodecágono',15:'pentadecágono',20:'icoságono'};
if(!Number.isInteger(n)||n<3||n>1000) return responder(sock,jid,msg,'📌 Ex.: $poligonosnome 5');
const soma=(n-2)*180; const interno=soma/n;
return responder(sock,jid,msg,'🔷 *'+n+' lados* = *'+(nomes[n]||'polígono de '+n+' lados')+'*\n\nSoma dos ângulos internos: '+soma+'°\nCada ângulo (se regular): '+interno.toFixed(1).replace('.',',')+'°');
 } };
