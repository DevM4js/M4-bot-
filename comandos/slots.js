// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const sim=['🍒','🍋','⭐','🔔','💎','🍇','7️⃣'];
module.exports={name:'slots',aliases:['caca','cacaniquel'],description:'Caca-niquel da sorte',
 async run(sock,msg){ const r=[sim[Math.floor(Math.random()*sim.length)],sim[Math.floor(Math.random()*sim.length)],sim[Math.floor(Math.random()*sim.length)]];
  const s=r.join(' | ');
  let txt='🎰 *CACA-NIQUEL*\n\n'+s+'\n\n';
  if(r[0]===r[1]&&r[1]===r[2]) txt+='🎉 *JACKPOT!* Três iguais, você é uma lenda da sorte! 🍀';
  else if(r[0]===r[1]||r[1]===r[2]||r[0]===r[2]) txt+='😊 Dois iguais! Por pouco, hein!';
  else txt+='😢 Nada dessa vez... a sorte tá te testando, tenta de novo!';
  await responder(sock,msg.key.remoteJid,msg,txt); } };
