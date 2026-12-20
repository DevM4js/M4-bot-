// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');

module.exports={name:'leideohm',aliases:[],description:'Lei de Ohm: tensão, corrente e resistência',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=(args||[]).join(' ').trim();
if(!t) return responder(sock,jid,msg,'📌 Exemplo:\n$leideohm 12 4');
const [v,r]=args.map(x=>Number(String(x).replace(',','.')));
if(!isFinite(v)||!(r>0)) return responder(sock,jid,msg,'📌 Use: $leideohm <tensão V> <resistência Ω>\nEx.: $leideohm 12 4');
const i=v/r;
return responder(sock,jid,msg,'🔌 *LEI DE OHM (V = R·I)*\n\nI = V/R = '+v+' V ÷ '+r+' Ω = *'+i.toFixed(2).replace('.',',')+' A*\nPotência: P = V·I = '+(v*i).toFixed(1).replace('.',',')+' W');
 } };
