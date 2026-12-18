// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:"emergencia",aliases:["numerosuteis"],description:"Números de emergência e utilidade pública do Brasil",
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
 await responder(sock,jid,msg,`🚨 *NÚMEROS DE EMERGÊNCIA — BRASIL*\n━━━━━━━━━━━━━━━\n🚑 *192* — SAMU (ambulância)\n🚒 *193* — Corpo de Bombeiros\n🚔 *190* — Polícia Militar\n🕵️ *197* — Polícia Civil\n🛣️ *191* — Polícia Rodoviária Federal\n\n🆘 *Outros importantes:*\n👩 *180* — Central da Mulher (violência doméstica)\n🧒 *100* — Direitos Humanos (criança, idoso, denúncia)\n☠️ *0800 722 6001* — Disque-Intoxicação (envenenamento)\n💛 *188* — CVV (apoio emocional, 24h, sigiloso)\n⚡ *116* — Defesa Civil\n🏥 *136* — Disque Saúde (SUS)\n\n💡 Salva esses números nos contatos e ensina as crianças. Em ligação de emergência, fala primeiro ONDE você está.`);
 } };
