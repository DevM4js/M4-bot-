// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $destravar18 on  -> menu +18 liberado pra todo mundo
// $destravar18 off -> menu +18 volta a ser só VIP (padrão)
// Só o dono (qualquer um dos dois números do .env) muda isso.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const grupo = require('../utils/grupo');
module.exports = { name:'destravar18', aliases:['liberar18','destrava18'], description:'Libera ou trava o menu +18 pra geral (so dono)',
 async run(sock,msg,args){
  const jid=msg.key.remoteJid;
  if(!grupo.ehDono(msg,sock)){
    await responder(sock,jid,msg,'🔒 Só o dono pode destrancar o menu +18 👑');
    return;
  }
  const arg=((args||[])[0]||'').toLowerCase();
  if(arg==='on'||arg==='liberar'||arg==='abrir'){
    grupo.setDezoitoLiberado(true);
    await responder(sock,jid,msg,'🔓 Menu +18 DESTRAVADO!\n'+vida.SEP+'\nAgora todo mundo pode usar os comandos +18, sem VIP.\nPra voltar a ser só VIP: $destravar18 off');
    return;
  }
  if(arg==='off'||arg==='travar'||arg==='fechar'){
    grupo.setDezoitoLiberado(false);
    await responder(sock,jid,msg,'🔒 Menu +18 TRAVADO de novo!\n'+vida.SEP+'\nVoltou a ser exclusivo de quem tem VIP 👑\nPra liberar pra geral: $destravar18 on');
    return;
  }
  const atual=grupo.dezoitoLiberado();
  await responder(sock,jid,msg,(atual?'🔓 O menu +18 tá LIBERADO pra geral.':'🔒 O menu +18 tá só pra VIP 👑')+'\n'+vida.SEP+'\n$destravar18 on — libera pra todo mundo\n$destravar18 off — volta a ser só VIP');
 } };
