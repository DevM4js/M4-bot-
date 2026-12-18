// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🎁 O presente",
  [
   "quadro com a foto mais bonita dos dois",
   "cesta de café da manhã caprichada",
   "livro com dedicatória na primeira página",
   "vale-massagem feito à mão",
   "playlist 'nossa história' com as músicas marcantes",
   "caneca combinando do casal"
  ]
 ],
 [
  "💰 Faixa de gasto",
  [
   "cabe no bolso: até R$ 50 com criatividade",
   "investimento médio: R$ 50 a R$ 150",
   "capricha que merece: acima de R$ 150"
  ]
 ],
 [
  "🎀 Como entregar",
  [
   "escondido, pra pessoa achar sem querer",
   "com bilhetinho junto, que derrete coração",
   "no meio de um programa a dois",
   "de surpresa, sem data especial nenhuma"
  ]
 ]
];
const FINAIS = [
 "Presente bom não é o mais caro: é o que mostra que você prestou atenção. 💝",
 "Anotou? Agora é só executar e colher o abraço de agradecimento!"
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'presentecasal',
  aliases: [],
  description: "Ideia de presente pro casal",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Ideia de presente pra {a} surpreender {b} (ou vice-versa):".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "casal" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `🎁 *IDEIA DE PRESENTE*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
