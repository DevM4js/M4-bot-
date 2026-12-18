// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $selic: taxa Selic atual do Banco Central (API gratis).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'selic', aliases: ['taxaselic'], description: 'Taxa Selic atual (Banco Central)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  try {
    const r = await axios.get(apis.get('bcb') + '/dados/serie/bcdata.sgs.432/dados/ultimos/1?formato=json', { timeout: 12000 });
    const d = r.data && r.data[0];
    if (!d) throw new Error('vazio');
    const taxa = parseFloat(d.valor);
    const mensal = (Math.pow(1 + taxa / 100, 1 / 12) - 1) * 100;
    await responder(sock, jid, msg, `🏦 *TAXA SELIC*\n━━━━━━━━━━━━━━━\n📈 *${taxa.toFixed(2).replace('.', ',')}% ao ano*\n📅 Referência: ${d.data}\n🗓️ Equivale a ~${mensal.toFixed(2).replace('.', ',')}% ao mês\n━━━━━━━━━━━━━━━\nÉ a taxa básica de juros do Brasil: manda no rendimento da poupança, CDB, Tesouro Selic e nos juros de empréstimo. Fonte: Banco Central.`);
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('consultar a Selic agora. Tenta de novo daqui a pouco.'));
  }
 } };
