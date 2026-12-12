// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r = require('../utils/rpg');
module.exports = { name:'rankgold', aliases:['topgold','toprico'], description:'Ranking dos mais ricos do RPG (por moedas)',
 async run(sock,msg){
  const lista=r.rankOuro();
  if(!lista.length){ await responder(sock, msg.key.remoteJid, msg, 'Ninguém tem conta no RPG ainda 😅\nCria sua conta com $criarconta!'); return; }
  const linhas=lista.map((u,i)=>`${i+1}. ${u.nome} — 💰 ${u.moedas} moedas (Lv.${u.level})`);
  await responder(sock, msg.key.remoteJid, msg,
`💰 RANKING DOS MAIS RICOS — TOP 10\n\n${linhas.join('\n')}`);
 } };
