// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'vozrobo',aliases:['vozderobo'],description:'Texto em estilo robô: $vozrobo oi gente',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const texto=(args||[]).join(' ').trim();
 if(!texto) return responder(sock,jid,msg,'🤖 *VOZ DE ROBÔ*\n━━━━━━━━━━━━━━━\n\nUse: *$vozrobo oi gente, eu sou um robô*');
 const resultado=(t=>'BIP BOP... '+t.toUpperCase().split(' ').join(' . ')+' . FIM DA TRANSMISSÃO. 🤖')(texto.slice(0,500));
 await responder(sock,jid,msg,'🤖 *VOZ DE ROBÔ*\n━━━━━━━━━━━━━━━\n\n'+resultado+'\n\n━━━━━━━━━━━━━━━\n💡 Leia em voz monótona pra completar o efeito.');
}};
