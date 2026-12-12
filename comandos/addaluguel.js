// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// Adiciona aluguel no grupo (so dono, dentro do grupo):
// $addaluguel 30 -> soma 30 dias (se ja tem aluguel ativo,
// estende a partir do vencimento; se nao, comeca de hoje).
const { responder } = require('../utils/header');
const aluguel = require('../utils/aluguel');
const grupo = require('../utils/grupo');
module.exports={name:'addaluguel',aliases:[],description:'Adiciona dias de aluguel no grupo (so dono)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro do grupo que vai receber o aluguel.'); return; }
  if(!grupo.ehDono(msg)){ await responder(sock,jid,msg,'Só o dono pode adicionar aluguel.'); return; }
  const dias=parseInt(args[0],10);
  if(!dias||dias<1||dias>3650){
    await responder(sock,jid,msg,'Me diz quantos dias de aluguel!\nExemplo: $addaluguel 30');
    return;
  }
  const novo=aluguel.adicionar(jid,dias);
  const restantes=aluguel.diasRestantes(jid);
  await responder(sock,jid,msg,`🔑 Aluguel adicionado! +${dias} dia${dias===1?'':'s'} ✅\n\nNovo vencimento: ${aluguel.formatarData(novo)}\nFaltam: ${restantes} dia${restantes===1?'':'s'}\n\nComandos liberados pra todo mundo no grupo. 🎉`);
 }};
