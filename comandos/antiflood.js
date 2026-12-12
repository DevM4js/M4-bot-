// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-flood do grupo (so ADM ou dono liga/desliga):
// $antiflood on   -> liga: mais de 5 mensagens em 10s trava os
//                    comandos da pessoa por 60 segundos
// $antiflood off  -> desliga
// $antiflood      -> mostra se esta ligado
// A contagem fica em utils/antiflood.js (hook no index.js).
const { responder } = require('../utils/header');
const antiflood = require('../utils/antiflood');
const grupo = require('../utils/grupo');
module.exports={name:'antiflood',aliases:[],description:'Anti-flood do grupo on/off (so ADM)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const arg=(args[0]||'').toLowerCase();
  if(!arg){
    await responder(sock,jid,msg,`🌊 *ANTI-FLOOD*\n\nEstado: *${antiflood.ligado(jid)?'ligado ✅':'desligado ❌'}*\n\nLigado, quem mandar mais de 5 mensagens em 10 segundos fica com os comandos travados por 60 segundos (ADM e dono são isentos).\nUse: $antiflood on ou $antiflood off`);
    return;
  }
  if(arg!=='on'&&arg!=='off'){
    await responder(sock,jid,msg,'Use: $antiflood on ou $antiflood off');
    return;
  }
  const sender=msg.key.participant||jid;
  if(!grupo.ehDono(msg) && !(await grupo.ehAdmin(sock,jid,sender))){
    await responder(sock,jid,msg,'Só ADM do grupo (ou o dono) pode mudar o anti-flood.');
    return;
  }
  antiflood.setLigado(jid,arg==='on');
  await responder(sock,jid,msg,arg==='on'
    ? '🌊 Anti-flood ligado! Mais de 5 mensagens em 10 segundos trava os comandos por 60 segundos.'
    : '🌊 Anti-flood desligado.');
 }};
