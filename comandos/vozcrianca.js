// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'vozcrianca',aliases:['crianca'],description:'Texto em estilo criança fofa: $vozcrianca quero bolo',
async run(sock,msg,args){
 const jid=msg.key.remoteJid; const texto=(args||[]).join(' ').trim();
 if(!texto) return responder(sock,jid,msg,'🧸 *VOZ DE CRIANÇA*\n━━━━━━━━━━━━━━━\n\nUse: *$vozcrianca quero bolo de chocolate*');
 const resultado=(t=>t.toLowerCase().replace(/r(?=[aeiou])/g,'l').replace(/rr/g,'l').replace(/ch/g,'x')+' 🥺👉👈')(texto.slice(0,500));
 await responder(sock,jid,msg,'🧸 *VOZ DE CRIANÇA*\n━━━━━━━━━━━━━━━\n\n'+resultado+'\n\n━━━━━━━━━━━━━━━\n💡 Troca o R por L, igual criança aprendendo a falar.');
}};
