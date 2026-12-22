// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const config = require('../config');
const { responder } = require('../utils/header');
const gartic = require('../utils/gartic');
const { norm } = gartic;

module.exports = {
  name: 'gartic',
  aliases: ['desenho', 'adivinhedesenho'],
  description: 'Gartic: adivinhe o desenho em emojis (filme, animal, comida...)',
  async run(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const p = config.prefix || '$';
    const arg = norm((args || []).join(' '));
    if (['categorias', 'categoria', 'lista', 'ajuda', 'help'].includes(arg)) {
      await responder(sock, jid, msg, gartic.textoCategorias());
      return;
    }
    if (['ranking', 'rank', 'placar', 'top'].includes(arg)) {
      await gartic.mostrarRanking(sock, msg);
      return;
    }
    if (['parar', 'stop', 'encerrar', 'desistir', 'cancelar'].includes(arg)) {
      await gartic.parar(sock, msg);
      return;
    }
    if (['dica', 'hint'].includes(arg)) {
      await gartic.pedirDica(sock, msg);
      return;
    }
    const categoria = gartic.resolverCategoria(arg);
    if (categoria === undefined) {
      await responder(sock, jid, msg,
        `🎨 Categoria *${args.join(' ')}* não existe 😅\n\n${gartic.textoCategorias()}`);
      return;
    }
    await gartic.abrirRodada(sock, msg, categoria);
  },
};
