// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $mudarnome <nome novo> (só dono): muda o nome do PERFIL do
// WhatsApp do número do bot — é esse nome que todo mundo vê nos
// grupos e no PV. Também salva em database/config.json (botName)
// pra menus/respostas usarem o nome novo na hora, sem reiniciar.
const { responder } = require('../utils/header');
const { ehDono } = require('../utils/grupo');
const config = require('../config');
const db = require('../utils/db');

// Limite do nome de perfil do WhatsApp.
const LIMITE = 25;

module.exports = {
  name: 'mudarnome',
  aliases: ['nomebot', 'mudarnomebot'],
  description: 'Mudar o nome do bot no WhatsApp (só dono): $mudarnome <nome novo>',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    if (!ehDono(msg, sock)) {
      await responder(sock, jid, msg, 'Só o dono pode mudar o nome do bot 👑');
      return;
    }
    const nomeNovo = (args || []).join(' ').replace(/["\\]/g, '').replace(/\s+/g, ' ').trim();
    if (!nomeNovo) {
      const perfil = (sock.user && sock.user.name) || config.botName;
      await responder(sock, jid, msg,
        `🤖 *NOME DO BOT*\n\n` +
        `📛 Nome atual no WhatsApp: *${perfil}*\n` +
        `🏷️ Nome dentro do bot (menus e comandos): *${config.botName}*\n\n` +
        `Pra mudar, manda:\n` +
        `*${config.prefix}mudarnome <nome novo>*\n` +
        `Ex: ${config.prefix}mudarnome Alex Bot\n\n` +
        `Muda em TUDO dentro do bot: menus, comandos, cartões e figurinha.\n\n` +
        `Máximo de ${LIMITE} caracteres, igual ao WhatsApp.`);
      return;
    }
    if (nomeNovo.length > LIMITE) {
      await responder(sock, jid, msg,
        `⚠️ Esse nome tem *${nomeNovo.length} caracteres* e o WhatsApp só aceita até *${LIMITE}* no nome do perfil.\n` +
        `Encurta um pouquinho e manda de novo 👑`);
      return;
    }
    if (typeof sock.updateProfileName !== 'function') {
      console.error('[mudarnome] sock.updateProfileName não existe nesta versão do Baileys.');
      await responder(sock, jid, msg,
        '❌ Não consegui mudar: esta versão da biblioteca do bot não tem a função de mudar o nome do perfil.\n' +
        'O nome continua *' + config.botName + '*.');
      return;
    }
    const nomeAntigo = config.botName;
    try {
      // Primeiro muda no WhatsApp de verdade (nome que todo mundo vê).
      await sock.updateProfileName(nomeNovo);
    } catch (e) {
      const motivo = (e && e.message) || String(e);
      console.error('[mudarnome] WhatsApp recusou mudar o nome para "' + nomeNovo + '":', motivo);
      await responder(sock, jid, msg,
        `❌ O WhatsApp recusou mudar o nome agora.\n` +
        `📛 Nome continua: *${nomeAntigo}*\n` +
        `⚠️ Motivo: ${motivo}\n\n` +
        `Se você trocou de nome várias vezes seguidas, o WhatsApp trava por um tempo — espera uns minutos e tenta de novo.`);
      return;
    }
    // Deu certo no WhatsApp: salva na config pra menus/respostas
    // usarem o nome novo já, e depois de reiniciar também.
    try {
      const cfg = db.read('config.json', { prefix: config.prefix, owners: [] });
      cfg.botName = nomeNovo;
      db.write('config.json', cfg);
    } catch (e) {
      console.error('[mudarnome] Nome mudou no WhatsApp, mas falhou salvar em database/config.json:', (e && e.message) || e);
    }
    config.botName = nomeNovo;
    if (sock.user) sock.user.name = nomeNovo;
    console.log(`[mudarnome] Nome do bot mudado: "${nomeAntigo}" -> "${nomeNovo}"`);
    await responder(sock, jid, msg,
      `✅ *NOME DO BOT MUDADO!*\n\n` +
      `📛 Antes: *${nomeAntigo}*\n` +
      `🆕 Agora: *${nomeNovo}*\n\n` +
      `Já tá valendo em TUDO dentro do bot: menus, comandos, cartões e figurinha — sem reiniciar 👑`);
  }
};
