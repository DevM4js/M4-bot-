// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const EXTRAS = [
 "inventar um app que rega planta sozinho",
 "transformar caixa de papelão em nave espacial",
 "criar uma receita com o que sobrou na geladeira",
 "desenhar um mapa do tesouro pro grupo"
];
const NIVEIS = [
 [
  0,
  "Modo cópia",
  "Hoje a inspiração tirou folga, mas amanhã ela volta com tudo."
 ],
 [
  30,
  "Faísca criativa",
  "Uma ideia boa por dia já coloca você na frente de muita gente."
 ],
 [
  60,
  "Mente inventiva",
  "Você enxerga solução onde todo mundo só vê problema."
 ],
 [
  85,
  "Gênio criativo",
  "Sua cabeça é uma fábrica de ideias: cuidado pra não explodir de tanto criar!"
 ]
];
function hashDia(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
module.exports = {
  name: 'criativo',
  aliases: [],
  description: "% criativo @pessoa",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, eu);
    const hoje = new Date().toISOString().slice(0, 10);
    const ident = alvoInfo.jid || (alvoInfo.temAlvo ? alvoInfo.texto.toLowerCase() : (msg.key.participant || msg.key.remoteJid));
    const h = hashDia('criativo|' + hoje + '|' + ident);
    const pct = h % 101;
    const barra = '█'.repeat(Math.round(pct / 10)) + '░'.repeat(10 - Math.round(pct / 10));
    let nivel = NIVEIS[0];
    for (const n of NIVEIS) if (pct >= n[0]) nivel = n;
    const extra = EXTRAS[h % EXTRAS.length];
    const texto = `🎨 *CRIATIVIDADE DO DIA*\n━━━━━━━━━━━━━━━\n👤 ${alvoInfo.texto}\n📊 *${pct}%* ${barra}\n🏷️ Nível: *${nivel[1]}*\n💬 ${nivel[2]}\n💡 Ideia genial de hoje: ${extra}\n\n📅 Resultado fixo de hoje — amanhã muda!`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
