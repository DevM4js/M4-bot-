// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const nv = require('../utils/nivel');
module.exports = { name:'rankativo', aliases:['topativo'], description:'Ranking dos mais ativos (por mensagens)',
 async run(sock,msg){
  const lista=nv.topAtivos(10);
  if(!lista.length){ await responder(sock, msg.key.remoteJid, msg, 'Ninguém mandou mensagem ainda 😅\nManda umas mensagens pra entrar no ranking!'); return; }
  const linhas=lista.map((u,i)=>`${i+1}. ${u.nome} — ${u.msgs} msgs (${u.rank.emoji} ${u.rank.nome} Lv.${u.level})`);
  await responder(sock, msg.key.remoteJid, msg,
`🔥 RANKING DE ATIVIDADE — TOP 10\n\n${linhas.join('\n')}`);
 } };
