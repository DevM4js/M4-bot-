// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
const { resolverAlvo } = require('../utils/mencao');
module.exports = { name: 'bater', aliases: ['baterem','porrada'], description: 'Bater de brincadeira em alguém (GIF): $bater @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'o bot');
  const alvo = alvoInfo.texto;
  const texto = `👊 ${msg.pushName||'Você'} bateu em ${alvo}! De brincadeira, sem machucar 😅`;
  const ok = await enviarGifSfw(sock,msg,'bonk',texto,alvoInfo.mentions);
  if (!ok) await sock.sendMessage(msg.key.remoteJid,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});
 } };
