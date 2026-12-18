// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db = require('../utils/db');
const { digitos } = require('../utils/grupo');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, '👥 *SÓ EM GRUPO*\n' + SEP + '\nEsse comando funciona dentro de um grupo, tá?'); return false; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🔒 *SÓ ADM*\n' + SEP + '\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
  return true;
}
module.exports = { name: 'listavip', aliases: [], description: 'Lista os VIPs presentes no grupo (só ADM)',
 async run(sock, msg) {
  if (!await soAdm(sock, msg)) return;
  const jid = msg.key.remoteJid;
  const meta = await sock.groupMetadata(jid).catch(() => null);
  const participantes = (meta && meta.participants) || [];
  const vipBot = new Set(((db.read('premium.json', { premium: [] }).premium) || []).map(digitos).filter(Boolean));
  const vipGp = new Set((((db.read('vipgp.json', { grupos: {} }).grupos) || {})[jid] || []).map(digitos).filter(Boolean));
  const achados = [];
  for (const p of participantes) {
    const ids = [p.id, p.lid, p.phoneNumber, p.participantAlt].map(digitos).filter(Boolean);
    const tipo = ids.some(d => vipBot.has(d)) ? 'VIP BOT 👑' : (ids.some(d => vipGp.has(d)) ? 'VIP GP ⭐' : null);
    if (tipo) achados.push({ jid: p.id, tipo });
  }
  if (!achados.length) { await responder(sock, jid, msg, '👑 *VIPs DO GRUPO*\n' + SEP + '\nNenhum VIP por aqui ainda 😅\nO dono libera com *$vipbot @pessoa* ou *$vipgp @pessoa*.'); return; }
  const linhas = achados.map((a, i) => (i + 1) + '. @' + digitos(a.jid) + ' — ' + a.tipo);
  await sock.sendMessage(jid, { text: '👑 *VIPs DO GRUPO* (' + achados.length + ')\n' + SEP + '\n' + linhas.join('\n') + '\n' + SEP + '\n👑 VIP BOT vale em todos os grupos • ⭐ VIP GP só neste', mentions: achados.map(a => a.jid) }, { quoted: msg });
 } };
