// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports = { name: 'envergonhado', aliases: ['vergonha2','timido'], description: 'Ficar envergonhado (GIF): $envergonhado @pessoa',
 async run(sock, msg, args) {
  const m = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])[0];
  const alvo = m ? '@' + m.split('@')[0] : (args.join(' ').trim() || 'o bot');
  const texto = `🙈 ${msg.pushName||'Você'} ficou todo envergonhado perto de ${alvo}...`;
  const ok = await enviarGifSfw(sock, msg, 'blush', texto);
  if (!ok) await responder(sock, msg.key.remoteJid, msg, texto);
 } };
