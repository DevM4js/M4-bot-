// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'eco',aliases:['ecos'],description:'Repete o texto com eco: $eco alô',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const texto=(args||[]).join(' ').trim();
 if(!texto) return responder(sock,jid,msg,'🏔️ *ECO*\n━━━━━━━━━━━━━━━\n\nUse: *$eco alô, tem alguém aí?*');
 const resultado=(t=>{const p=t.split(/\s+/);const ultima=p[p.length-1].replace(/[?!.,]/g,'');return t+'\n'+ultima+'...\n'+ultima.toLowerCase()+'...\n'+ultima.toLowerCase().split('').join(' ')+'... 🏔️';})(texto.slice(0,500));
 await responder(sock,jid,msg,'🏔️ *ECO*\n━━━━━━━━━━━━━━━\n\n'+resultado+'\n\n━━━━━━━━━━━━━━━\n💡 O eco repete a última palavra cada vez mais longe.');
}};
