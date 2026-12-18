// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $antifigurinha on/off: bloqueia figurinha de quem nao e ADM (apaga + aviso).
const { responder } = require('../utils/header');
const antimidia = require('../utils/antimidia');
module.exports = { name: 'antifigurinha', aliases: ['antisticker','antifig'], description: 'Anti-figurinha do grupo (on/off) — so ADM',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, 'Use dentro de um grupo. 😉'); return; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🛡️ Só ADM pode usar esse comando.'); return; }
  const sub = String(args[0] || '').toLowerCase();
  if (sub === 'on' || sub === 'ligar') {
    antimidia.definir(jid, 'figurinha', true);
    await responder(sock, jid, msg, '🎨 *Anti-figurinha LIGADO!*\n━━━━━━━━━━━━━━━\nQuem não é ADM e mandar figurinha tem a mensagem apagada. ADM e dono passam livre.\n⚠️ Preciso ser ADM do grupo pra conseguir apagar.');
    return;
  }
  if (sub === 'off' || sub === 'desligar') {
    antimidia.definir(jid, 'figurinha', false);
    await responder(sock, jid, msg, '🎨 *Anti-figurinha DESLIGADO.*\nAgora todo mundo pode mandar figurinha de novo. 😄');
    return;
  }
  const estado = antimidia.ligado(jid, 'figurinha');
  await responder(sock, jid, msg, '🎨 *Anti-figurinha:* ' + (estado ? 'LIGADO ✅' : 'DESLIGADO ❌') + '\n━━━━━━━━━━━━━━━\n$antifigurinha on — bloqueia figurinha de quem não é ADM\n$antifigurinha off — libera pra todo mundo');
 } };
