// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'horoscopo',aliases:['signo'],description:'Horoscopo do dia',
 async run(sock,msg,args){ const s=args[0]||'seu signo'; const msgs=['Hoje e dia de sorte!','Um bom dia para comecar algo novo.','Cuidado com gastos hoje.','Alguem especial vai te surpreender.']; await responder(sock,msg.key.remoteJid,msg,`🔮 Horoscopo de ${s}:\n${msgs[Math.floor(Math.random()*msgs.length)]}`); } };
