// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $ex @pessoa: porcentagem de zoeira (fixa no dia).
const vida = require('../utils/vida');
const { resolverAlvo } = require('../utils/mencao');
const FRASES = [
  'Bloqueia logo esse número, pelo amor! 📵',
  'Stalkear o perfil do ex não conta como superar. 👀',
  'A fila anda, mas parece que a sua tá parada... 🚶',
  'Terapia e um rolê novo resolvem. Confia! ✨',
];
function pctDoDia(chave) {
  const hoje = new Date().toISOString().slice(0, 10);
  let h = 0;
  const s = chave + hoje;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 101;
}
module.exports = { name: 'ex', aliases: ['meuex','exnamorado'], description: 'Porcentagem de ainda preso(a) no ex: $ex @pessoa',
 async run(sock, msg, args) {
  const alvoInfo = await resolverAlvo(sock, msg, args, 'você');
  const pct = pctDoDia('ex:' + (alvoInfo.mentions[0] || msg.key.participant || msg.key.remoteJid));
  const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
  const texto = '💔 *AINDA PRESO(A) NO EX*\n━━━━━━━━━━━━━━━\n' + alvoInfo.texto + ' está *' + pct + '%* ainda preso(a) no ex hoje!\n' + barra + ' ' + pct + '%\n' + vida.sorteia(FRASES);
  await sock.sendMessage(msg.key.remoteJid, { text: texto, ...(alvoInfo.mentions.length ? { mentions: alvoInfo.mentions } : {}) }, { quoted: msg });
 } };
