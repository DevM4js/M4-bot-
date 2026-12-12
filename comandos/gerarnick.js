// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const a=['Dark','Shadow','Fire','Ice','Turbo','Ninja','Ghost','Storm','Wolf','Dragon','Cyber','Pixel','Lucky','Magic','Power','King','Neo','Zero'];
const b=['Gamer','Pro','BR','YT','7','X','99','_oficial','FF','Z','Killer','Boy','Girl','TOP','MVP','God'];
module.exports={name:'gerarnick',aliases:['nick','gerarnome'],description:'Gera um nick aleatorio',
 async run(sock,msg){ const n=a[Math.floor(Math.random()*a.length)]+b[Math.floor(Math.random()*b.length)];
  await responder(sock,msg.key.remoteJid,msg,`🎲 Seu nick: *${n}*\n\nNao gostou? Manda $gerarnick de novo.`); } };
