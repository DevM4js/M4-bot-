// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
module.exports = { name: 'convencido', aliases: ['debochar','metido'], description: 'Ficar convencido/debochar (GIF): $convencido @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'o bot');
  const alvo = alvoInfo.texto;
  const texto = `😏 ${msg.pushName||'Você'} tá se achando perto de ${alvo}!`;
  const ok = await enviarGifSfw(sock,msg,'smug',texto,alvoInfo.mentions);
  if (!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
