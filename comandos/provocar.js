// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports = { name: 'provocar', aliases: ['zoar','bullying'], description: 'Provocar de brincadeira (GIF): $provocar @pessoa',
 async run(sock, msg, args) {
  const m = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])[0];
  const alvo = m ? '@' + m.split('@')[0] : (args.join(' ').trim() || 'o bot');
  const texto = `😜 ${msg.pushName||'Você'} provocou ${alvo} de brincadeira!`;
  const ok = await enviarGifSfw(sock, msg, 'bully', texto);
  if (!ok) await responder(sock, msg.key.remoteJid, msg, texto);
 } };
