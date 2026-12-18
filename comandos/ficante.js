// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ficante @pessoa: porcentagem de zoeira (fixa no dia).
const vida = require('../utils/vida');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
  'O grupo já percebeu, só falta oficializar! 👀',
  'Tá no modo "a gente só tá se conhecendo" faz meses... 😅',
  'Se beijar na frente de todo mundo, vira namoro automaticamente!',
  'Status: enrolando com sucesso. 🏆',
];
function pctDoDia(chave) {
  const hoje = new Date().toISOString().slice(0, 10);
  let h = 0;
  const s = chave + hoje;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 101;
}
module.exports = { name: 'ficante', aliases: ['ficantes'], description: 'Porcentagem de ficante: $ficante @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'você');
  const pct = pctDoDia('ficante:' + (alvoInfo.mentions[0] || msg.key.participant || msg.key.remoteJid));
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  const texto = '😏 *FICANTE*\n━━━━━━━━━━━━━━━\n' + alvoInfo.texto + ' está *' + pct + '%* ficante hoje!\n' + barra + ' ' + pct + '%\n' + vida.sorteia(FRASES);
  await sock.sendMessage(msg.key.remoteJid, { text: texto, ...(alvoInfo.mentions.length ? { mentions: alvoInfo.mentions } : {}) }, { quoted: msg });
 } };
