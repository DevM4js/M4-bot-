// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Anti-link do grupo (so ADM ou dono muda o modo):
// $antilink            -> mostra o modo atual e os modos
// $antilink hard       -> apaga o link E remove quem mandou
// $antilink soft       -> so apaga a mensagem do link
// $antilink grupo      -> so apaga link de convite de grupo
// $antilink off        -> desliga
// A moderacao em si fica em utils/antilink.js (hook no index.js).
const { responder } = require('../utils/header');
const antilink = require('../utils/antilink');
const grupo = require('../utils/grupo');
const EXPLICA={
  off:'desligado, link passa normal',
  hard:'apaga o link E remove quem mandou',
  soft:'só apaga a mensagem do link',
  grupo:'só apaga link de convite de grupo (chat.whatsapp.com)',
};
module.exports={name:'antilink',aliases:[],description:'Anti-link do grupo: hard, soft, grupo ou off (so ADM)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const modo=(args[0]||'').toLowerCase();
  const atual=antilink.getModo(jid);
  if(!modo){
    await responder(sock,jid,msg,`🚫 *ANTI-LINK*\n\nModo atual: *${atual}* (${EXPLICA[atual]})\n\nModos:\n• $antilink hard — apaga o link e remove quem mandou\n• $antilink soft — só apaga a mensagem do link\n• $antilink grupo — só apaga link de convite de grupo\n• $antilink off — desliga\n\nADM do grupo e dono são isentos. Pra apagar/remover, preciso ser ADM do grupo.`);
    return;
  }
  if(!antilink.MODOS.includes(modo)){
    await responder(sock,jid,msg,`Modo inválido 😅\nUse: $antilink hard, $antilink soft, $antilink grupo ou $antilink off\nAtual: *${atual}*`);
    return;
  }
  const sender=msg.key.participant||jid;
  if(!grupo.ehDono(msg) && !(await grupo.ehAdmin(sock,jid,sender))){
    await responder(sock,jid,msg,'Só ADM do grupo (ou o dono) pode mudar o anti-link.');
    return;
  }
  antilink.setModo(jid,modo);
  await responder(sock,jid,msg,modo==='off'
    ? '🚫 Anti-link desligado. Link liberado no grupo.'
    : `🚫 Anti-link ligado no modo *${modo}*: ${EXPLICA[modo]}.`);
 }};
