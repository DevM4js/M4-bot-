// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { enviarGifSfw } = require('../utils/gif');
module.exports = { name: 'convencido', aliases: ['debochar','metido'], description: 'Ficar convencido/debochar (GIF): $convencido @pessoa',
 async run(sock, msg, args) {
  const m = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [])[0];
  const alvo = m ? '@' + m.split('@')[0] : (args.join(' ').trim() || 'o bot');
  const texto = `😏 ${msg.pushName||'Você'} tá se achando perto de ${alvo}!`;
  const ok = await enviarGifSfw(sock, msg, 'smug', texto);
  if (!ok) await responder(sock, msg.key.remoteJid, msg, texto);
 } };
