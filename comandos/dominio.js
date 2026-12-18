// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $dominio <site>: quem registrou, validade e status (RDAP, gratis).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
function dataBR(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return isNaN(d) ? '—' : d.toLocaleDateString('pt-BR');
}
module.exports = { name: 'dominio', aliases: ['whois','consultardominio','dominioinfo'], description: 'Consulta um dominio: $dominio google.com',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid;
  let alvo = (args[0] || '').trim().toLowerCase().replace(/^https?:\/\//, '').split('/')[0];
  if (!alvo || !alvo.includes('.')) { await responder(sock, jid, msg, '🌐 *CONSULTAR DOMÍNIO*\n━━━━━━━━━━━━━━━\nUse: $dominio google.com\nMostro registro, validade e status do site.'); return; }
  await responder(sock, jid, msg, vida.espera('os dados do domínio'));
  try {
    const r = await axios.get(apis.get('rdap') + '/domain/' + encodeURIComponent(alvo), { timeout: 15000, headers: { Accept: 'application/rdap+json' } });
    const d = r.data || {};
    const eventos = {};
    (d.events || []).forEach((e) => { eventos[e.eventAction] = e.eventDate; });
    let registrador = '—';
    const ent = (d.entities || []).find((e) => (e.roles || []).includes('registrar'));
    if (ent && ent.vcardArray && ent.vcardArray[1]) {
      const fn = ent.vcardArray[1].find((v) => v[0] === 'fn');
      if (fn) registrador = fn[3];
    }
    const ns = (d.nameservers || []).map((n) => n.ldhName).filter(Boolean).slice(0, 4);
    await responder(sock, jid, msg, `🌐 *${(d.ldhName || alvo).toLowerCase()}*\n━━━━━━━━━━━━━━━\n📅 Registrado em: ${dataBR(eventos.registration)}\n⏳ Vence em: ${dataBR(eventos.expiration)}\n🔄 Última mudança: ${dataBR(eventos['last changed'])}\n🏢 Registrador: ${registrador}\n📌 Status: ${(d.status || []).join(', ') || '—'}${ns.length ? '\n🖥️ Servidores DNS:\n' + ns.map((n) => '• ' + n.toLowerCase()).join('\n') : ''}`);
  } catch (e) {
    const status = e && e.response && e.response.status;
    await responder(sock, jid, msg, status === 404
      ? `🌐 *${alvo}*\n━━━━━━━━━━━━━━━\nNão achei registro desse domínio. Pode estar livre pra registrar, ou o nome tá errado. 👀`
      : vida.erro('consultar esse domínio agora.'));
  }
 } };
