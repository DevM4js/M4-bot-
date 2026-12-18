// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'textolento',aliases:['lento'],description:'Texto espaçado bem lento: $textolento calma',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const texto=(args||[]).join(' ').trim();
 if(!texto) return responder(sock,jid,msg,'🐢 *TEXTO LENTO*\n━━━━━━━━━━━━━━━\n\nUse: *$textolento calma, respira*');
 const resultado=(t=>t.split('').join(' ')+' 🐢')(texto.slice(0,500));
 await responder(sock,jid,msg,'🐢 *TEXTO LENTO*\n━━━━━━━━━━━━━━━\n\n'+resultado+'\n\n━━━━━━━━━━━━━━━\n💡 Pra quando a pessoa precisa ler devagarinho.');
}};
