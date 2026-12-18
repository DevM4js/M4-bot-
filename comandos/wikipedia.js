// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $wikipedia <assunto>: resumo da Wikipedia em portugues (gratis).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'wikipedia', aliases: ['wiki','enciclopedia'], description: 'Resumo da Wikipedia: $wikipedia Brasil',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const q = args.join(' ').trim();
  if (!q) { await responder(sock, jid, msg, '📚 *WIKIPÉDIA*\n━━━━━━━━━━━━━━━\nUse: $wikipedia <assunto>\nEx: $wikipedia Santos Dumont'); return; }
  await responder(sock, jid, msg, vida.espera('o resumo'));
  const headers = { 'User-Agent': 'M4BOT/2.18 (WhatsApp bot)' };
  try {
    let titulo = q;
    try {
      const busca = await axios.get(apis.get('wikipedia') + '/w/api.php', { params: { action: 'opensearch', search: q, limit: 1, format: 'json' }, timeout: 12000, headers });
      if (busca.data && busca.data[1] && busca.data[1][0]) titulo = busca.data[1][0];
    } catch (e) {}
    const r = await axios.get(apis.get('wikipedia') + '/api/rest_v1/page/summary/' + encodeURIComponent(titulo.replace(/ /g, '_')), { timeout: 12000, headers });
    const d = r.data || {};
    if (!d.extract) throw new Error('vazio');
    const texto = `📚 *${d.title}*\n━━━━━━━━━━━━━━━\n${d.extract.slice(0, 900)}\n━━━━━━━━━━━━━━━\n🔗 ${(d.content_urls && d.content_urls.desktop && d.content_urls.desktop.page) || 'https://pt.wikipedia.org/wiki/' + encodeURIComponent(titulo)}`;
    if (d.thumbnail && d.thumbnail.source) {
      try { await sock.sendMessage(jid, { image: { url: d.thumbnail.source }, caption: texto }, { quoted: msg }); return; } catch (e) {}
    }
    await responder(sock, jid, msg, texto);
  } catch (e) {
    await responder(sock, jid, msg, `📚 Não achei *${q}* na Wikipédia agora. Tenta outro nome, ou pesquisa aqui:\nhttps://pt.wikipedia.org/w/index.php?search=${encodeURIComponent(q)}`);
  }
 } };
