// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $antivideo on/off: bloqueia vídeo de quem nao e ADM (apaga + aviso).
const { responder } = require('../utils/header');
const antimidia = require('../utils/antimidia');
module.exports = { name: 'antivideo', aliases: [], description: 'Anti-vídeo do grupo (on/off) — so ADM',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, 'Use dentro de um grupo. 😉'); return; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🛡️ Só ADM pode usar esse comando.'); return; }
  const sub = String(args[0] || '').toLowerCase();
  if (sub === 'on' || sub === 'ligar') {
    antimidia.definir(jid, 'video', true);
    await responder(sock, jid, msg, '🎬 *Anti-vídeo LIGADO!*\n━━━━━━━━━━━━━━━\nQuem não é ADM e mandar vídeo tem a mensagem apagada. ADM e dono passam livre.\n⚠️ Preciso ser ADM do grupo pra conseguir apagar.');
    return;
  }
  if (sub === 'off' || sub === 'desligar') {
    antimidia.definir(jid, 'video', false);
    await responder(sock, jid, msg, '🎬 *Anti-vídeo DESLIGADO.*\nAgora todo mundo pode mandar vídeo de novo. 😄');
    return;
  }
  const estado = antimidia.ligado(jid, 'video');
  await responder(sock, jid, msg, '🎬 *Anti-vídeo:* ' + (estado ? 'LIGADO ✅' : 'DESLIGADO ❌') + '\n━━━━━━━━━━━━━━━\n$antivideo on — bloqueia vídeo de quem não é ADM\n$antivideo off — libera pra todo mundo');
 } };
