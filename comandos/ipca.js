// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ipca: inflacao oficial do ultimo mes e dos ultimos 12 meses (BCB).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'ipca', aliases: ['inflacao','inflacaooficial'], description: 'Inflacao IPCA do mes e de 12 meses (Banco Central)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  try {
    const r = await axios.get(apis.get('bcb') + '/dados/serie/bcdata.sgs.433/dados/ultimos/12?formato=json', { timeout: 12000 });
    const lista = Array.isArray(r.data) ? r.data : [];
    if (!lista.length) throw new Error('vazio');
    const ultimo = lista[lista.length - 1];
    const acumulado = lista.reduce((acc, d) => acc * (1 + parseFloat(d.valor) / 100), 1);
    const doze = (acumulado - 1) * 100;
    const fmt = (n) => n.toFixed(2).replace('.', ',') + '%';
    await responder(sock, jid, msg, `📊 *INFLAÇÃO (IPCA)*\n━━━━━━━━━━━━━━━\n🗓️ Último mês (${ultimo.data}): *${fmt(parseFloat(ultimo.valor))}*\n📅 Últimos 12 meses: *${fmt(doze)}*\n━━━━━━━━━━━━━━━\nÉ o índice oficial que mede quanto os preços subiram no Brasil. R$ 100 de um ano atrás viraram R$ ${(100 * acumulado).toFixed(2).replace('.', ',')} hoje. Fonte: Banco Central/IBGE.`);
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('consultar o IPCA agora. Tenta de novo daqui a pouco.'));
  }
 } };
