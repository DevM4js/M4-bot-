// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports = { name: 'futebol', aliases: ['ultimateteam'], description: 'Ultimate Team do M4: time, packs, loja, pênalti PVP e partida',
  async run(sock, msg) {
    const jid = msg.key.remoteJid;
    await responder(sock, jid, msg,
      '⚽ *FUTEBOL — ULTIMATE TEAM DO M4*\n━━━━━━━━━━━━━━━\n' +
      '👔 *$criartime <nome>* — cria seu time e ganha 3 packs prata + 2 ouro + 1 lenda\n' +
      '📸 *$meutime* — foto e elenco do seu time\n' +
      '📦 *$abrirpack prata/ouro/lenda* — abre pack\n' +
      '🛒 *$packjogador prata/ouro/lenda* — compra pack\n' +
      '🔎 *$lojajogador <nome>* — loja de jogadores\n' +
      '✍️ *$contratarjogador <nome>* — contrata jogador\n' +
      '🏟️ *$jogar* ou *$jogar @pessoa* — partida com foto de GOL\n' +
      '🥅 *$penaltipvp @pessoa* — pênaltis PVP com botões (só no grupo)');
  } };
