// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const config = require('../config');
const vida = require('../utils/vida');

const ELOGIOS = [
  'Quer saber do meu grande dono? 👑',
  'Esse bot tem dono, e o homem é brabo demais! 🔥',
  'Respeita o chefão! Quem comanda essa máquina é ele 👑',
  'Você chamou pelo nome certo: o dono é simplesmente o melhor! 😎',
  'Atrás desse bot tem um dono de respeito, visionário e brabo! 🚀',
  'Meu criador, meu chefe e o rei desse bot! 👑🔥',
];

module.exports = {
  name: 'dono',
  aliases: ['suporte', 'ownerinfo'],
  description: 'Conheça o grande dono do bot e o suporte oficial',
  async run(sock, msg) {
    const num = (config.ownerNumber || '').replace(/[^0-9]/g, '');
    const nome = `${config.author || 'Vinícius'} (${config.nickname || 'M4'})`;
    const elogio = vida.sorteia(ELOGIOS);
    const texto = num
      ? [
          elogio,
          vida.SEP,
          `👑 *Dono:* ${nome}`,
          '🧠 *Criador e comandante do M4 BOT*',
          `📱 *Suporte oficial:* +${num}`,
          `💬 *WhatsApp:* https://wa.me/${num}`,
          vida.SEP,
          'Precisou de ajuda, VIP ou aluguel? Fala direto com o chefão! 😄',
        ].join('\n')
      : [
          elogio,
          vida.SEP,
          `👑 *Dono:* ${nome}`,
          '🧠 *Criador e comandante do M4 BOT*',
          vida.SEP,
          '⚠️ O número de suporte do dono ainda não foi configurado no .env (OWNER_NUMBER).',
        ].join('\n');
    await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
