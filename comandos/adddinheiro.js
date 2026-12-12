// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { ehDono } = require('../utils/grupo');
const rpg=require('../utils/rpg');
const { alvoEValor,fmt }=require('../utils/donoRpg');
module.exports={name:'adddinheiro',aliases:['addmoedas','dardinheiro','dar'],description:'Dar moedas pra uma pessoa (só dono): $dar @pessoa <valor> (ou $adddinheiro)',
 async run(sock,msg,args){
  if(!ehDono(msg,sock)){ await responder(sock,msg.key.remoteJid,msg,'Só o dono pode usar esse comando 👑'); return; }
  const r=await alvoEValor(sock,msg,args);
  if(r.erro){ await responder(sock,msg.key.remoteJid,msg,'👑 Use: $dar @pessoa <valor> (ou $adddinheiro)\nEx: $adddinheiro @fulano 1000 (sem limite: vale 1kk, 1m, 1.000.000...)\nTambém vale responder a mensagem da pessoa.'); return; }
  const valor=r.valor; // sem limite: o dono adiciona quanto quiser
  const {id,u,criada}=rpg.contaDaPessoa(r.ids);
  u.moedas+=valor;
  // Teto de saldo da economia nao corta o que o dono entregou:
  // o saldo resultante vira o teto autorizado dessa pessoa.
  if(rpg.saldoTotal(u)>rpg.SALDO_MAX) u.tetoAutorizado=rpg.saldoTotal(u);
  rpg.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`👑 *DINHEIRO ENTREGUE!*\n💰 +${fmt(valor)} moedas pra pessoa marcada${criada?'\n⚔️ Conta RPG criada pra ela na hora!':''}\n💵 Saldo dela agora: *${fmt(u.moedas)} moedas*`);
 } };
