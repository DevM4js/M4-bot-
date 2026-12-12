// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Tira o aluguel do grupo (so dono, dentro do grupo): os comandos
// param de funcionar pra todo mundo (menos dono e $aluguel),
// se o sistema de aluguel estiver ligado.
const { responder } = require('../utils/header');
const aluguel = require('../utils/aluguel');
const grupo = require('../utils/grupo');
module.exports={name:'delaluguel',aliases:[],description:'Tira o aluguel do grupo (so dono)',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro do grupo que vai perder o aluguel.'); return; }
  if(!grupo.ehDono(msg)){ await responder(sock,jid,msg,'Só o dono pode tirar o aluguel.'); return; }
  const tinha=aluguel.remover(jid);
  await responder(sock,jid,msg,tinha
    ? '🔒 Aluguel removido desse grupo. Os comandos ficam pausados até um novo $addaluguel.'
    : 'Esse grupo não tinha aluguel pra remover.');
 }};
