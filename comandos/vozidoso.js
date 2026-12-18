// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'vozidoso',aliases:['idoso'],description:'Texto em estilo vovô contando história: $vozidoso no meu tempo',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const texto=(args||[]).join(' ').trim();
 if(!texto) return responder(sock,jid,msg,'👴 *VOZ DE IDOSO*\n━━━━━━━━━━━━━━━\n\nUse: *$vozidoso no meu tempo era melhor*');
 const resultado=(t=>'👴 No meu tempo, meu filho... '+t.charAt(0).toLowerCase()+t.slice(1)+'... e olha que eu já vi muita coisa nessa vida, viu? Senta aqui que eu te conto...')(texto.slice(0,500));
 await responder(sock,jid,msg,'👴 *VOZ DE IDOSO*\n━━━━━━━━━━━━━━━\n\n'+resultado+'\n\n━━━━━━━━━━━━━━━\n💡 Senta que lá vem história...');
}};
