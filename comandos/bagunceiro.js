// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const EXTRAS = [
 "um pé de meia que sumiu em 2019",
 "o carregador que estava 'bem aqui'",
 "a chave que aparece só depois de comprar outra",
 "o controle remoto dentro da geladeira"
];
const NIVEIS = [
 [
  0,
  "Quase um monge",
  "Sua arrumação assusta até quem visita: tudo alinhado demais."
 ],
 [
  30,
  "Baguncinha leve",
  "Um montinho de roupa na cadeira não faz mal a ninguém."
 ],
 [
  60,
  "Tornado doméstico",
  "Por onde passa, deixa um rastro de coisas fora do lugar."
 ],
 [
  85,
  "Furacão categoria 5",
  "Sua bagunça tem CEP próprio e já virou ponto turístico."
 ]
];
function hashDia(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
module.exports = {
  name: 'bagunceiro',
  aliases: [],
  description: "% bagunceiro @pessoa",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, eu);
    const hoje = new Date().toISOString().slice(0, 10);
    const ident = alvoInfo.jid || (alvoInfo.temAlvo ? alvoInfo.texto.toLowerCase() : (msg.key.participant || msg.key.remoteJid));
    const h = hashDia('bagunceiro|' + hoje + '|' + ident);
    const pct = h % 101;
    const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
    let nivel = NIVEIS[0];
    for (const n of NIVEIS) if (pct >= n[0]) nivel = n;
    const extra = EXTRAS[h % EXTRAS.length];
    const texto = `🌪️ *BAGUNÇA DO DIA*\n━━━━━━━━━━━━━━━\n👤 ${alvoInfo.texto}\n📊 *${pct}%* ${barra}\n🏷️ Nível: *${nivel[1]}*\n💬 ${nivel[2]}\n🧦 Item perdido na bagunça: ${extra}\n\n📅 Resultado fixo de hoje — amanhã muda!`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
