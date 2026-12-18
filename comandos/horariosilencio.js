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
function minutosAgoraSP() {
  const partes = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const h = Number((partes.find(p => p.type === 'hour') || {}).value || 0) % 24;
  const m = Number((partes.find(p => p.type === 'minute') || {}).value || 0);
  return h * 60 + m;
}
function paraMinutos(hhmm) {
  const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]), min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}
module.exports = { name: 'horariosilencio', aliases: [], description: 'Configura o horário de silêncio do grupo (só ADM)',
 async run(sock, msg, args) {
  if (!await soAdm(sock, msg)) return;
  const jid = msg.key.remoteJid;
  const dados = db.read('horariosilencio.json', { grupos: {} });
  if (!dados.grupos || typeof dados.grupos !== 'object') dados.grupos = {};
  const sub = String(args[0] || '').toLowerCase();
  if (sub === 'off' || sub === 'desligar') {
    delete dados.grupos[jid];
    db.write('horariosilencio.json', dados);
    await responder(sock, jid, msg, '🔊 *HORÁRIO DE SILÊNCIO DESLIGADO*\n' + SEP + '\nO grupo volta ao ritmo normal, sem horário combinado.');
    return;
  }
  if (args.length >= 2) {
    const ini = paraMinutos(args[0]), fim = paraMinutos(args[1]);
    if (ini === null || fim === null || ini === fim) { await responder(sock, jid, msg, '🤫 Use assim: *$horariosilencio 22:00 07:00*\n(Hora de início e de fim, formato 24h)'); return; }
    dados.grupos[jid] = { inicio: args[0], fim: args[1] };
    db.write('horariosilencio.json', dados);
    await responder(sock, jid, msg, '🤫 *HORÁRIO DE SILÊNCIO DEFINIDO*\n' + SEP + '\n🌙 Das *' + args[0] + '* até às *' + args[1] + '* o grupo fica quietinho.\n\n📌 É um combinado registrado pro grupo: pra fechar de verdade nesse horário, um ADM usa *$gpf* (e *$gpa* pra abrir).\n🔊 Desligar: *$horariosilencio off*');
    return;
  }
  const atual = dados.grupos[jid];
  if (!atual) { await responder(sock, jid, msg, '🤫 *HORÁRIO DE SILÊNCIO*\n' + SEP + '\nNenhum horário definido ainda.\nDefinir: *$horariosilencio 22:00 07:00*'); return; }
  const agora = minutosAgoraSP();
  const ini = paraMinutos(atual.inicio), fim = paraMinutos(atual.fim);
  const dentro = ini < fim ? (agora >= ini && agora < fim) : (agora >= ini || agora < fim);
  await responder(sock, jid, msg, '🤫 *HORÁRIO DE SILÊNCIO*\n' + SEP + '\n🌙 Das *' + atual.inicio + '* até às *' + atual.fim + '* (horário de Brasília)\n' + (dentro ? '😴 *Agora estamos no horário de silêncio.*' : '🔊 Agora tá fora do horário de silêncio.') + '\n\n🔊 Desligar: *$horariosilencio off*');
 } };
