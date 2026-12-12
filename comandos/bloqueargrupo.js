// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Bloqueia o grupo (so dono, dentro do grupo): o bot ignora tudo
// naquele grupo, so o dono consegue usar (pra desbloquear depois
// com $desbloqueargrupo).
const { responder } = require('../utils/header');
const bloqueio = require('../utils/bloqueio');
const grupo = require('../utils/grupo');
module.exports={name:'bloqueargrupo',aliases:[],description:'Bloqueia o grupo, so o dono usa (so dono)',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro do grupo que você quer bloquear.'); return; }
  if(!grupo.ehDono(msg)){ await responder(sock,jid,msg,'Só o dono pode bloquear o grupo.'); return; }
  if(bloqueio.bloqueado(jid)){ await responder(sock,jid,msg,'🔒 Esse grupo já está bloqueado.'); return; }
  bloqueio.bloquear(jid);
  await responder(sock,jid,msg,'🔒 Grupo bloqueado! Agora só o dono consegue usar o bot aqui.\nPra liberar: $desbloqueargrupo');
 }};
