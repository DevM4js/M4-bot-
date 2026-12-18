// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const EXTRAS = [
 "a gaveta de meias por cor",
 "as pastas do celular por categoria",
 "a agenda com tudo anotado",
 "a mochila pronta na noite anterior"
];
const NIVEIS = [
 [
  0,
  "Caos controlado",
  "Sua bagunça tem sistema próprio: só você entende, e tá tudo bem."
 ],
 [
  30,
  "Organização seletiva",
  "Organiza o que importa e deixa o resto pra depois (pra sempre)."
 ],
 [
  60,
  "Tudo no lugar",
  "Planilha, lista e etiqueta: seu sobrenome é ordem."
 ],
 [
  85,
  "Mestre da ordem",
  "Até a bagunça dos outros você arruma sem perceber."
 ]
];
function hashDia(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
module.exports = {
  name: 'organizado',
  aliases: [],
  description: "% organizado @pessoa",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, eu);
    const hoje = new Date().toISOString().slice(0, 10);
    const ident = alvoInfo.jid || (alvoInfo.temAlvo ? alvoInfo.texto.toLowerCase() : (msg.key.participant || msg.key.remoteJid));
    const h = hashDia('organizado|' + hoje + '|' + ident);
    const pct = h % 101;
    const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
    let nivel = NIVEIS[0];
    for (const n of NIVEIS) if (pct >= n[0]) nivel = n;
    const extra = EXTRAS[h % EXTRAS.length];
    const texto = `🗂️ *ORGANIZAÇÃO DO DIA*\n━━━━━━━━━━━━━━━\n👤 ${alvoInfo.texto}\n📊 *${pct}%* ${barra}\n🏷️ Nível: *${nivel[1]}*\n💬 ${nivel[2]}\n🗄️ Item mais organizado: ${extra}\n\n📅 Resultado fixo de hoje — amanhã muda!`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
