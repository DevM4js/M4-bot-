// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
module.exports = { name: 'envergonhado', aliases: ['vergonha2','timido'], description: 'Ficar envergonhado (GIF): $envergonhado @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'o bot');
  const alvo = alvoInfo.texto;
  const texto = `🙈 ${msg.pushName||'Você'} ficou todo envergonhado perto de ${alvo}...`;
  const ok = await enviarGifSfw(sock,msg,'blush',texto,alvoInfo.mentions);
  if (!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
