// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const prem = require('../utils/premium');
const { ehDono } = require('../utils/grupo');
module.exports = { name:'removepremium', aliases:['tirarvip'], description:'Tirar VIP de todos os grupos (so dono)',
 async run(sock,msg){
  if(!ehDono(msg,sock)){ await responder(sock,msg.key.remoteJid,msg,'Só o dono pode usar esse comando 👑'); return; }
  const alvo=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[])[0];
  if(!alvo){ await responder(sock,msg.key.remoteJid,msg,'Use: $tirarvip @pessoa'); return; }
  // Resolve LID+telefone da pessoa marcada: salva/remove todos os
  // formatos, senao o VIP nao reconhece depois (bug do LID).
  const ids=await prem.idsDaPessoa(sock,msg.key.remoteJid,alvo);
  prem.removeVarios(ids);
  await responder(sock,msg.key.remoteJid,msg,'💎 VIP BOT removido! A pessoa não acessa mais o menu +18.');
 } };
