// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis = require('../utils/apis');
const axios = require('axios');
const SEP = '━━━━━━━━━━━━━━━';
const num = s => { s = String(s == null ? '' : s).trim(); if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); return parseFloat(s); };
const fmt = (n, d) => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d });
module.exports = { name: 'avalanche', aliases: [], description: 'Cotação do Avalanche (AVAX) em real e dólar',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const qtd = num(args[0]);
  try {
    const r = await axios.get(apis.get('coingecko') + '/api/v3/simple/price', {
      params: { ids: 'avalanche-2', vs_currencies: 'brl,usd', include_24hr_change: true },
      timeout: 15000,
    });
    const d = r.data && r.data['avalanche-2'];
    if (!d || !d.brl) throw new Error('sem cotação');
    const variacao = Number(d.brl_24h_change || 0);
    let conv = '';
    if (!isNaN(qtd) && qtd > 0) conv = '\n\n💱 ' + fmt(qtd, 4) + ' AVAX = *R$ ' + fmt(qtd * d.brl) + '*\n💱 R$ ' + fmt(qtd) + ' = *' + fmt(qtd / d.brl, 6) + ' AVAX*';
    await responder(sock, jid, msg, '🔺 *AVALANCHE (AVAX)*\n' + SEP + '\n🇧🇷 Real: *R$ ' + fmt(d.brl) + '*\n🇺🇸 Dólar: *US$ ' + fmt(d.usd) + '*\n' + (variacao >= 0 ? '📈' : '📉') + ' Últimas 24h: ' + (variacao >= 0 ? '+' : '') + fmt(variacao) + '%' + conv + '\n' + SEP + '\nFonte: CoinGecko 🦎 • Converter: $avalanche 2');
  } catch (e) {
    await responder(sock, jid, msg, '😅 Não consegui buscar a cotação do Avalanche agora. Tenta de novo daqui a pouco!');
  }
 } };
