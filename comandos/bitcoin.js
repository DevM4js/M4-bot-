// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos = require('../utils/novos');

module.exports = {
  name: 'bitcoin',
  aliases: ['btc'],
  description: 'Cotação do Bitcoin em real e dólar (CoinGecko)',
  run: novos.bitcoin,
};
