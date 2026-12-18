// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $antifoto on/off: bloqueia foto de quem nao e ADM (apaga + aviso).
const { responder } = require('../utils/header');
const antimidia = require('../utils/antimidia');
module.exports = { name: 'antifoto', aliases: [], description: 'Anti-foto do grupo (on/off) — so ADM',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, 'Use dentro de um grupo. 😉'); return; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🛡️ Só ADM pode usar esse comando.'); return; }
  const sub = String(args[0] || '').toLowerCase();
  if (sub === 'on' || sub === 'ligar') {
    antimidia.definir(jid, 'foto', true);
    await responder(sock, jid, msg, '📷 *Anti-foto LIGADO!*\n━━━━━━━━━━━━━━━\nQuem não é ADM e mandar foto tem a mensagem apagada. ADM e dono passam livre.\n⚠️ Preciso ser ADM do grupo pra conseguir apagar.');
    return;
  }
  if (sub === 'off' || sub === 'desligar') {
    antimidia.definir(jid, 'foto', false);
    await responder(sock, jid, msg, '📷 *Anti-foto DESLIGADO.*\nAgora todo mundo pode mandar foto de novo. 😄');
    return;
  }
  const estado = antimidia.ligado(jid, 'foto');
  await responder(sock, jid, msg, '📷 *Anti-foto:* ' + (estado ? 'LIGADO ✅' : 'DESLIGADO ❌') + '\n━━━━━━━━━━━━━━━\n$antifoto on — bloqueia foto de quem não é ADM\n$antifoto off — libera pra todo mundo');
 } };
