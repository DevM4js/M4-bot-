// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports = { name: 'rir', aliases: ['risada','gargalhar'], description: 'Rir com alguém (GIF): $rir @pessoa',
 async run(sock, msg, args) {
  const m = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])[0];
  const alvo = m ? '@' + m.split('@')[0] : (args.join(' ').trim() || 'o bot');
  const texto = `😂 ${msg.pushName||'Você'} caiu na risada com ${alvo}! KKKKK`;
  const ok = await enviarGifSfw(sock, msg, 'happy', texto);
  if (!ok) await responder(sock, msg.key.remoteJid, msg, texto);
 } };
