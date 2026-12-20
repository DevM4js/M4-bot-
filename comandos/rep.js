// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db = require('../utils/db');
module.exports = { name: 'rep', aliases: ['reputacao'], description: 'Da + ou - reputacao para alguem: $rep + @pessoa ou $rep - @pessoa',
 async run(sock, msg, args) {
  const jid = msg.key.remoteJid; const sinal = args[0];
  const m = (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || []);
  if (!m.length || !['+', '-'].includes(sinal)) { await responder(sock, jid, msg, 'Use: $rep + @pessoa (elogio) ou $rep - @pessoa (reclamacao)'); return; }
  const eu = require('../utils/identidade').idDoRemetente(msg, sock) || msg.key.participant || jid;
  if (m[0].split('@')[0].replace(/[^0-9]/g, '') === String(eu).split('@')[0].replace(/[^0-9]/g, '')) {
    await responder(sock, jid, msg, '😅 Reputação pra si mesmo não vale!'); return;
  }
  const all = db.read('reputacao.json', {});
  const votos = all.__votos && typeof all.__votos === 'object' ? all.__votos : {};
  const chaveVoto = eu + '>' + m[0];
  const hoje = new Date().toDateString();
  if (votos[chaveVoto] === hoje) { await responder(sock, jid, msg, '⭐ Você já deu reputação pra essa pessoa hoje. Volta amanhã!'); return; }
  votos[chaveVoto] = hoje; all.__votos = votos;
  const key = m[0]; all[key] = (all[key] || 0) + (sinal === '+' ? 1 : -1);
  db.write('reputacao.json', all);
  await sock.sendMessage(jid,{text:`⭐ Reputacao de @${m[0].split('@')[0]}: *${all[key]}* pontos ${sinal === '+' ? '👍' : '👎'}\n\nVeja o ranking com $toprep`,mentions:[m[0]]},{quoted:msg});
 } };
