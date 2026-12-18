// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $antiaudio on/off: bloqueia áudio de quem nao e ADM (apaga + aviso).
const { responder } = require('../utils/header');
const antimidia = require('../utils/antimidia');
module.exports = { name: 'antiaudio', aliases: [], description: 'Anti-áudio do grupo (on/off) — so ADM',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, 'Use dentro de um grupo. 😉'); return; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🛡️ Só ADM pode usar esse comando.'); return; }
  const sub = String(args[0] || '').toLowerCase();
  if (sub === 'on' || sub === 'ligar') {
    antimidia.definir(jid, 'audio', true);
    await responder(sock, jid, msg, '🎤 *Anti-áudio LIGADO!*\n━━━━━━━━━━━━━━━\nQuem não é ADM e mandar áudio tem a mensagem apagada. ADM e dono passam livre.\n⚠️ Preciso ser ADM do grupo pra conseguir apagar.');
    return;
  }
  if (sub === 'off' || sub === 'desligar') {
    antimidia.definir(jid, 'audio', false);
    await responder(sock, jid, msg, '🎤 *Anti-áudio DESLIGADO.*\nAgora todo mundo pode mandar áudio de novo. 😄');
    return;
  }
  const estado = antimidia.ligado(jid, 'audio');
  await responder(sock, jid, msg, '🎤 *Anti-áudio:* ' + (estado ? 'LIGADO ✅' : 'DESLIGADO ❌') + '\n━━━━━━━━━━━━━━━\n$antiaudio on — bloqueia áudio de quem não é ADM\n$antiaudio off — libera pra todo mundo');
 } };
