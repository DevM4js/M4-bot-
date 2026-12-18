// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { ehDono } = require('../utils/grupo');
const nv=require('../utils/nivel');
const { alvoEValor,idDoXP,fmt }=require('../utils/donoRpg');
module.exports={name:'tirarnivel',aliases:['removernivel'],description:'Tirar nível (só dono): $tirarnivel @pessoa <qtd> ou $tirarnivel <qtd> de você mesmo',
 async run(sock,msg,args){
  if(!ehDono(msg,sock)){ await responder(sock,msg.key.remoteJid,msg,'Só o dono pode usar esse comando 👑'); return; }
  const r=await alvoEValor(sock,msg,args);
  if(r.erro){ await responder(sock,msg.key.remoteJid,msg,'👑 Use: $tirarnivel @pessoa <quantidade>\nEx: $tirarnivel @fulano 2\nSem marcar ninguém tira de você mesmo: $tirarnivel 2\nTambém vale responder a mensagem da pessoa.'); return; }
  const qtd=r.valor;
  const id=idDoXP(r.ids);
  const antes=nv.get(id);
  const depois=nv.addXP(id,-qtd*nv.XP_POR_NIVEL);
  await responder(sock,msg.key.remoteJid,msg,`👑 *PATENTE REMOVIDA!* (nível do bot)\n⚡ -${fmt(qtd)} nível(is) ${r.proprio?'de você mesmo':'da pessoa marcada'}\n${antes.rank.emoji} Lv.${fmt(antes.level)} → ${depois.rank.emoji} *${depois.rank.nome} Lv.${fmt(depois.level)}*\n✨ XP total: ${fmt(depois.xp)}`);
 } };
