// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const EXTRAS = [
 "'o trânsito estava impossível'",
 "'meu alarme não tocou'",
 "'já estou saindo' (ainda de pijama)",
 "'estou a 5 minutinhos' (a 40 minutos)"
];
const NIVEIS = [
 [
  0,
  "Relógio quebrado",
  "Você chega tão atrasado que o evento já virou lembrança."
 ],
 [
  30,
  "Pontualidade flexível",
  "Chega na hora... da segunda parte do compromisso."
 ],
 [
  60,
  "Quase britânico",
  "Raramente atrasa, e quando atrasa avisa com antecedência."
 ],
 [
  85,
  "Relógio suíço",
  "Você chega antes de quem marcou o horário. Impressionante!"
 ]
];
function hashDia(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
module.exports = {
  name: 'pontual',
  aliases: [],
  description: "% pontual @pessoa",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, eu);
    const hoje = new Date().toISOString().slice(0, 10);
    const ident = alvoInfo.jid || (alvoInfo.temAlvo ? alvoInfo.texto.toLowerCase() : (msg.key.participant || msg.key.remoteJid));
    const h = hashDia('pontual|' + hoje + '|' + ident);
    const pct = h % 101;
    const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
    let nivel = NIVEIS[0];
    for (const n of NIVEIS) if (pct >= n[0]) nivel = n;
    const extra = EXTRAS[h % EXTRAS.length];
    const texto = `⏰ *PONTUALIDADE DO DIA*\n━━━━━━━━━━━━━━━\n👤 ${alvoInfo.texto}\n📊 *${pct}%* ${barra}\n🏷️ Nível: *${nivel[1]}*\n💬 ${nivel[2]}\n🕐 Desculpa clássica de atraso: ${extra}\n\n📅 Resultado fixo de hoje — amanhã muda!`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
