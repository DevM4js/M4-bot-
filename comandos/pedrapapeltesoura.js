// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = { name:'pedrapapeltesoura', aliases:['ppt','jokenpo'], description:'Pedra papel tesoura',
 async run(sock,msg,args){ const e=(args[0]||'').toLowerCase(); const op=['pedra','papel','tesoura']; if(!op.includes(e)){ await responder(sock,msg.key.remoteJid,msg,'Use: $pedrapapeltesoura pedra | papel | tesoura'); return; } const b=op[Math.floor(Math.random()*3)]; let r = e===b?'Empate! 🤝':(e==='pedra'&&b==='tesoura')||(e==='papel'&&b==='pedra')||(e==='tesoura'&&b==='papel')?'Voce ganhou! 🎉':'Voce perdeu! 😅'; await responder(sock,msg.key.remoteJid,msg,`Voce: ${e} ✊✋✌️\nBot: ${b}\n${r}`); } };
