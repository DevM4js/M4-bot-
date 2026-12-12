// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'calc',aliases:['calculadora','calcular'],description:'Calculadora',
 async run(sock,msg,args){ const exp=args.join(' '); if(!/^[0-9+\-*/().\s]+$/.test(exp)||!exp){ await responder(sock,msg.key.remoteJid,msg,'Use: $calc 2+2*3'); return; } try{ const r=Function('"use strict";return ('+exp+')')(); await responder(sock,msg.key.remoteJid,msg,`🧮 ${exp} = *${r}*`); }catch(e){ await responder(sock,msg.key.remoteJid,msg,'Conta invalida.'); } } };
