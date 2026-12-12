// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const prem = require('../utils/premium');
const { ehDono } = require('../utils/grupo');
module.exports = { name:'tirarvipgp', aliases:[], description:'Tirar VIP deste grupo (so dono)',
 async run(sock,msg){
  if(!ehDono(msg,sock)){ await responder(sock,msg.key.remoteJid,msg,'Só o dono pode usar esse comando 👑'); return; }
  const grupo=msg.key.remoteJid;
  if(!grupo||!grupo.endsWith('@g.us')){ await responder(sock,msg.key.remoteJid,msg,'Use dentro do grupo onde a pessoa vai ter VIP GP 🏠'); return; }
  const alvo=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[])[0];
  if(!alvo){ await responder(sock,msg.key.remoteJid,msg,'Use: $tirarvipgp @pessoa'); return; }
  const ids=await prem.idsDaPessoa(sock,grupo,alvo);
  prem.removeVipGp(grupo,ids);
  await responder(sock,msg.key.remoteJid,msg,'💎 VIP GP removido deste grupo!');
 } };
