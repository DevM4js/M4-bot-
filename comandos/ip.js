// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ip <endereco>: localizacao e provedor de um IP (ip-api, gratis).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'ip', aliases: ['consultarip','ipinfo','localizarip'], description: 'Consulta um IP: $ip 8.8.8.8',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  const alvo = (args[0] || '').trim();
  if (!alvo) { await responder(sock, jid, msg, '🌐 *CONSULTAR IP*\n━━━━━━━━━━━━━━━\nUse: $ip 8.8.8.8\nMostro país, cidade, provedor e fuso desse endereço.'); return; }
  try {
    const r = await axios.get(apis.get('ipapi') + '/json/' + encodeURIComponent(alvo) + '?lang=pt-BR', { timeout: 12000 });
    const d = r.data || {};
    if (d.status !== 'success') throw new Error('nao achei');
    await responder(sock, jid, msg, `🌐 *IP ${d.query}*\n━━━━━━━━━━━━━━━\n📍 ${d.city || '—'}, ${d.regionName || '—'} — ${d.country || '—'}\n🏢 Provedor: ${d.isp || '—'}${d.org && d.org !== d.isp ? '\n🏛️ Organização: ' + d.org : ''}\n🕐 Fuso: ${d.timezone || '—'}\n🗺️ Mapa: https://www.google.com/maps?q=${d.lat},${d.lon}\n━━━━━━━━━━━━━━━\nLocalização aproximada do provedor, não é endereço exato de pessoa.`);
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('consultar esse IP agora. Confere se ele tá certo (ex: 8.8.8.8).'));
  }
 } };
