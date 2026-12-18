// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db = require('../utils/db');
const SEP = '━━━━━━━━━━━━━━━';
async function soAdm(sock, msg) {
  const jid = msg.key.remoteJid;
  if (!jid.endsWith('@g.us')) { await responder(sock, jid, msg, '👥 *SÓ EM GRUPO*\n' + SEP + '\nEsse comando funciona dentro de um grupo, tá?'); return false; }
  if (!await require('../utils/grupo').podeAdmin(sock, msg)) { await responder(sock, jid, msg, '🔒 *SÓ ADM*\n' + SEP + '\nEsse comando é só pra ADM do grupo (ou o dono do bot) 🛡️'); return false; }
  return true;
}
module.exports = { name: 'modoserio', aliases: [], description: 'Ativa o modo sério do grupo (só ADM)',
 async run(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const jid = msg.key.remoteJid;
  const dados = db.read('modogp.json', { grupos: {} });
  if (!dados.grupos || typeof dados.grupos !== 'object') dados.grupos = {};
  if (String(args[0] || '').toLowerCase() === 'status') {
    const atual = dados.grupos[jid];
    await responder(sock, jid, msg, '🧐 *MODO DO GRUPO*\n' + SEP + '\n' + (atual === 'festa' ? '🎉 Agora tá em *MODO FESTA*!' : atual === 'serio' ? '🧐 Agora tá em *MODO SÉRIO*.' : 'Nenhum modo definido ainda. Liga com *$modofesta* ou *$modoserio*.'));
    return;
  }
  dados.grupos[jid] = 'serio';
  db.write('modogp.json', dados);
  await responder(sock, jid, msg, '🧐 *MODO SÉRIO ATIVADO!*\n' + SEP + '\nAgora é foco: sem flood, sem zoeira fora de hora e respeito total às regras.\n📌 Regras do grupo: *$regras* • Avisos: *$avisogrupo*\n' + SEP + '\n🔁 Trocar: *$modofesta* • Ver modo atual: *$modoserio status*');
 } };
