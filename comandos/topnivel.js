// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const nv = require('../utils/nivel');
module.exports = { name:'topnivel', aliases:['rankxp','topxp','topnivelxp'], description:'Ranking de XP',
 async run(sock,msg){
  const lista=nv.top(10);
  if(!lista.length){ await responder(sock, msg.key.remoteJid, msg, 'Ninguém tem XP ainda 😅\nManda umas mensagens pra ganhar XP!'); return; }
  const linhas=lista.map((u,i)=>`${i+1}. ${u.rank.emoji} ${u.nome} — ${u.rank.nome} Lv.${u.level} (${u.xp} XP)`);
  await responder(sock, msg.key.remoteJid, msg,
`🏆 RANKING DE XP — TOP 10\n\n${linhas.join('\n')}`);
 } };
