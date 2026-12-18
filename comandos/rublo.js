// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios = require('axios');
const SEP = '━━━━━━━━━━━━━━━';
const num = s => { s = String(s == null ? '' : s).trim(); if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); return parseFloat(s); };
const fmt = (n, d) => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d });
module.exports = { name: 'rublo', aliases: [], description: 'Cotação do Rublo russo em tempo real',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const qtd = num(args[0]);
  let bid = null, extra = '';
  try {
    const r = await axios.get('https://economia.awesomeapi.com.br/last/RUB-BRL', { timeout: 8000 });
    const d = r.data['RUBBRL'];
    bid = parseFloat(d.bid);
    extra = '\n📈 Máxima do dia: R$ ' + fmt(parseFloat(d.high), 4) + '\n📉 Mínima do dia: R$ ' + fmt(parseFloat(d.low), 4) + '\n📊 Variação: ' + (parseFloat(d.pctChange) >= 0 ? '🟢 +' : '🔴 ') + fmt(parseFloat(d.pctChange)) + '%';
  } catch (e) {
    try {
      const r2 = await axios.get('https://api.exchangerate-api.com/v4/latest/RUB', { timeout: 8000 });
      bid = r2.data.rates.BRL;
      extra = '\n(fonte reserva)';
    } catch (e2) {}
  }
  if (!bid || isNaN(bid)) { await responder(sock, jid, msg, '😅 Não consegui buscar a cotação do Rublo russo agora. Tenta de novo em instantes!'); return; }
  let conv = '';
  if (!isNaN(qtd) && qtd > 0) conv = '\n\n💱 ₽' + fmt(qtd) + ' = *R$ ' + fmt(qtd * bid) + '*\n💱 R$ ' + fmt(qtd) + ' = *₽' + fmt(qtd / bid, 4) + '*';
  await responder(sock, jid, msg, '🇷🇺 *RUBLO RUSSO HOJE*\n' + SEP + '\n💵 1 ₽= *R$ ' + fmt(bid, 4) + '*' + extra + conv + '\n\n💡 Converter: $rublo 100');
 } };
