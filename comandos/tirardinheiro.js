// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { ehDono } = require('../utils/grupo');
const rpg=require('../utils/rpg');
const { alvoEValor,fmt }=require('../utils/donoRpg');
module.exports={name:'tirardinheiro',aliases:['tirarmoedas','removerdinheiro'],description:'Tirar moedas (só dono): $tirardinheiro @pessoa <valor> ou $tirardinheiro <valor> de você mesmo',
 async run(sock,msg,args){
  if(!ehDono(msg,sock)){ await responder(sock,msg.key.remoteJid,msg,'Só o dono pode usar esse comando 👑'); return; }
  const r=await alvoEValor(sock,msg,args);
  if(r.erro){ await responder(sock,msg.key.remoteJid,msg,'👑 Use: $tirardinheiro @pessoa <valor>\nEx: $tirardinheiro @fulano 500\nSem marcar ninguém tira de você mesmo: $tirardinheiro 500\nTambém vale responder a mensagem da pessoa.'); return; }
  const valor=r.valor;
  const {id,u}=rpg.contaDaPessoa(r.ids);
  const tirado=Math.min(valor,u.moedas);
  u.moedas-=tirado;
  if(rpg.saldoTotal(u)<=rpg.SALDO_MAX) delete u.tetoAutorizado;
  else u.tetoAutorizado=rpg.saldoTotal(u);
  rpg.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`👑 *DINHEIRO REMOVIDO!*\n💸 -${fmt(tirado)} moedas ${r.proprio?'de você mesmo':'da pessoa marcada'}\n💵 ${r.proprio?'Seu saldo agora':'Saldo dela agora'}: *${fmt(u.moedas)} moedas*`);
 } };
