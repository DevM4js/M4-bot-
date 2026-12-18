// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const EXTRAS = [
 "aproveitar toda promoção de mercado",
 "levar marmita em vez de almoçar fora",
 "esperar a Black Friday de verdade",
 "dividir assinatura com a família toda"
];
const NIVEIS = [
 [
  0,
  "Bolso furado",
  "Economizar é uma palavra que seu dicionário pulou."
 ],
 [
  30,
  "Poupador iniciante",
  "Guarda um pouquinho, mas o lanche do fim de semana vence."
 ],
 [
  60,
  "Cofrinho fiel",
  "Todo mês sobra um tanto: o futuro agradece."
 ],
 [
  85,
  "Mestre das finanças",
  "Você faz o dinheiro render até dormindo. Ensina a gente!"
 ]
];
function hashDia(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
module.exports = {
  name: 'economico',
  aliases: [],
  description: "% econômico @pessoa",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, eu);
    const hoje = new Date().toISOString().slice(0, 10);
    const ident = alvoInfo.jid || (alvoInfo.temAlvo ? alvoInfo.texto.toLowerCase() : (msg.key.participant || msg.key.remoteJid));
    const h = hashDia('economico|' + hoje + '|' + ident);
    const pct = h % 101;
    const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
    let nivel = NIVEIS[0];
    for (const n of NIVEIS) if (pct >= n[0]) nivel = n;
    const extra = EXTRAS[h % EXTRAS.length];
    const texto = `🐷 *ECONOMIA DO DIA*\n━━━━━━━━━━━━━━━\n👤 ${alvoInfo.texto}\n📊 *${pct}%* ${barra}\n🏷️ Nível: *${nivel[1]}*\n💬 ${nivel[2]}\n💰 Truque de economia: ${extra}\n\n📅 Resultado fixo de hoje — amanhã muda!`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
