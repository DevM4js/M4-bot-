// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $aluguel            -> mostra o aluguel do grupo (qualquer um)
// $aluguel on / off   -> liga/desliga o sistema inteiro (so dono)
// Grupo sem aluguel ativo nao executa comando (so este e os do
// dono). PV nao tem aluguel.
const { responder } = require('../utils/header');
const aluguel = require('../utils/aluguel');
const grupo = require('../utils/grupo');
const config = require('../config');
module.exports={name:'aluguel',aliases:[],description:'Ve o aluguel do grupo (on/off so dono)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  const arg=(args[0]||'').toLowerCase();
  if(arg==='on'||arg==='off'){
    if(!grupo.ehDono(msg)){ await responder(sock,jid,msg,'Só o dono pode ligar/desligar o sistema de aluguel.'); return; }
    aluguel.setSistema(arg==='on');
    await responder(sock,jid,msg,arg==='on'
      ? '🔑 Sistema de aluguel LIGADO: grupo sem aluguel ativo não executa comando.'
      : '🔓 Sistema de aluguel DESLIGADO: comandos liberados em todos os grupos.');
    return;
  }
  if(!jid.endsWith('@g.us')){
    await responder(sock,jid,msg,'🔑 O aluguel é por grupo: usa $aluguel dentro do grupo pra ver o vencimento.\nNo PV os comandos são liberados, sem aluguel.');
    return;
  }
  if(!aluguel.sistemaLigado()){
    await responder(sock,jid,msg,'🔓 O sistema de aluguel está desligado: comandos liberados pra todo mundo aqui.');
    return;
  }
  if(aluguel.ativo(jid)){
    const dias=aluguel.diasRestantes(jid);
    await responder(sock,jid,msg,`🔑 *ALUGUEL ATIVO* ✅\n\nVence em: ${aluguel.formatarData(aluguel.vencimento(jid))}\nFaltam: ${dias} dia${dias===1?'':'s'}\n\nComandos liberados pra todo mundo no grupo. 🎉`);
    return;
  }
  const num=(config.ownerNumber||'').replace(/[^0-9]/g,'');
  let texto='🔒 *SEM ALUGUEL ATIVO*\n\nEsse grupo está sem aluguel (vencido ou nunca teve), então os comandos estão pausados.\nFala com o dono '+config.author+' (M4) pra liberar o bot aqui.';
  if(num) texto+=`\n👑 wa.me/${num}`;
  await responder(sock,jid,msg,texto);
 }};
