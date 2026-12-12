// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { ehDono } = require('../utils/grupo');
const nv=require('../utils/nivel');
const { alvoEValor,idDoXP,fmt }=require('../utils/donoRpg');
module.exports={name:'addnivel',aliases:['addlevel','darlevel'],description:'Dar nível pra uma pessoa (só dono): $addnivel @pessoa <qtd>',
 async run(sock,msg,args){
  if(!ehDono(msg,sock)){ await responder(sock,msg.key.remoteJid,msg,'Só o dono pode usar esse comando 👑'); return; }
  const r=await alvoEValor(sock,msg,args);
  if(r.erro){ await responder(sock,msg.key.remoteJid,msg,'👑 Use: $addnivel @pessoa <quantidade>\nEx: $addnivel @fulano 5\nTambém vale responder a mensagem da pessoa.'); return; }
  const qtd=r.valor; // sem limite
  const id=idDoXP(r.ids);
  const antes=nv.get(id);
  const depois=nv.addXP(id,qtd*nv.XP_POR_NIVEL);
  await responder(sock,msg.key.remoteJid,msg,`👑 *NÍVEL ENTREGUE!*\n⚡ +${fmt(qtd)} nível(is) pra pessoa marcada\n${antes.rank.emoji} Lv.${fmt(antes.level)} → ${depois.rank.emoji} *${depois.rank.nome} Lv.${fmt(depois.level)}*\n✨ XP total: ${fmt(depois.xp)}`);
 } };
