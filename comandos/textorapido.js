// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'textorapido',aliases:['rapido'],description:'Texto corrido sem espaços: $textorapido bora logo',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const texto=(args||[]).join(' ').trim();
 if(!texto) return responder(sock,jid,msg,'⚡ *TEXTO RÁPIDO*\n━━━━━━━━━━━━━━━\n\nUse: *$textorapido bora logo gente*');
 const resultado=(t=>t.replace(/\s+/g,'')+'⚡⚡⚡')(texto.slice(0,500));
 await responder(sock,jid,msg,'⚡ *TEXTO RÁPIDO*\n━━━━━━━━━━━━━━━\n\n'+resultado+'\n\n━━━━━━━━━━━━━━━\n💡 Sem espaço pra respirar!');
}};
