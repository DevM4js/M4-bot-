// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'ordinalextenso',aliases:[],description:'Ordinal por extenso (1º primeiro, 2º segundo...)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$ordinalextenso 21');
const n=parseInt(t);
if(!Number.isInteger(n)||n<1||n>999) return responder(sock,jid,msg,'📌 Manda um número de 1 a 999. Ex.: $ordinalextenso 21');
const u=['','primeiro','segundo','terceiro','quarto','quinto','sexto','sétimo','oitavo','nono'];
const d=['','décimo','vigésimo','trigésimo','quadragésimo','quinquagésimo','sexagésimo','septuagésimo','octogésimo','nonagésimo'];
const c=['','centésimo','ducentésimo','trecentésimo','quadringentésimo','quingentésimo','sexcentésimo','septingentésimo','octingentésimo','noningentésimo'];
const partes=[]; const cen=Math.floor(n/100), dez=Math.floor(n%100/10), un=n%10;
if(cen)partes.push(c[cen]); if(dez)partes.push(d[dez]); if(un)partes.push(u[un]);
return responder(sock,jid,msg,'🏅 *'+n+'º* = '+partes.join(' '));
 } };
