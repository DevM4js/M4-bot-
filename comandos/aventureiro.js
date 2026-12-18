// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const EXTRAS = [
 "trilha até uma cachoeira escondida",
 "viagem de mochila sem roteiro",
 "acampar vendo as estrelas",
 "conhecer uma cidadezinha do interior"
];
const NIVEIS = [
 [
  0,
  "Turista do sofá",
  "Sua maior aventura é trocar de canal sem levantar."
 ],
 [
  30,
  "Aventureiro de fim de semana",
  "Topa um passeio, desde que tenha banheiro perto."
 ],
 [
  60,
  "Explorador nato",
  "Mapa na mão e pé na estrada: medo é só tempero."
 ],
 [
  85,
  "Lenda das trilhas",
  "Se tem caminho, você vai. Se não tem, você abre um."
 ]
];
function hashDia(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
module.exports = {
  name: 'aventureiro',
  aliases: [],
  description: "% aventureiro @pessoa",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, eu);
    const hoje = new Date().toISOString().slice(0, 10);
    const ident = alvoInfo.jid || (alvoInfo.temAlvo ? alvoInfo.texto.toLowerCase() : (msg.key.participant || msg.key.remoteJid));
    const h = hashDia('aventureiro|' + hoje + '|' + ident);
    const pct = h % 101;
    const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
    let nivel = NIVEIS[0];
    for (const n of NIVEIS) if (pct >= n[0]) nivel = n;
    const extra = EXTRAS[h % EXTRAS.length];
    const texto = `🧭 *AVENTURA DO DIA*\n━━━━━━━━━━━━━━━\n👤 ${alvoInfo.texto}\n📊 *${pct}%* ${barra}\n🏷️ Nível: *${nivel[1]}*\n💬 ${nivel[2]}\n🗺️ Próxima aventura sonhada: ${extra}\n\n📅 Resultado fixo de hoje — amanhã muda!`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
