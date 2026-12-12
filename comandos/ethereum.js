// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const novos = require('../utils/novos');

module.exports = {
  name: 'ethereum',
  aliases: ['eth'],
  description: 'Cotação do Ethereum em real e dólar (CoinGecko)',
  run: novos.ethereum,
};
