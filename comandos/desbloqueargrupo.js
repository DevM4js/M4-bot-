// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Desbloqueia o grupo (so dono, dentro do grupo): volta a valer
// para todo mundo (respeitando o aluguel, se estiver ligado).
const { responder } = require('../utils/header');
const bloqueio = require('../utils/bloqueio');
const grupo = require('../utils/grupo');
module.exports={name:'desbloqueargrupo',aliases:[],description:'Desbloqueia o grupo (so dono)',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro do grupo que você quer desbloquear.'); return; }
  if(!grupo.ehDono(msg)){ await responder(sock,jid,msg,'Só o dono pode desbloquear o grupo.'); return; }
  const tinha=bloqueio.desbloquear(jid);
  await responder(sock,jid,msg,tinha
    ? '🔓 Grupo desbloqueado! Todo mundo pode usar o bot de novo.'
    : 'Esse grupo não estava bloqueado.');
 }};
