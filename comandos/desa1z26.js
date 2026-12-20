// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'desa1z26',aliases:[],description:'Decodifica A1Z26 (15-12-1 vira OLA)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$desa1z26 15-12-1');
const partes=t.split(/[\s-]+/).filter(Boolean);
if(!partes.every(p=>/^\d+$/.test(p)&&+p>=1&&+p<=26)) return responder(sock,jid,msg,'❌ Manda números de 1 a 26 separados por hífen. Ex.: $desa1z26 15-12-1');
return responder(sock,jid,msg,'🔡 '+partes.map(p=>String.fromCharCode(64+ +p)).join(''));
 } };
