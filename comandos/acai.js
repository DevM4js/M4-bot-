// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🥣 Tamanho",
  [
   "300ml pra matar a vontade",
   "500ml caprichado",
   "700ml pra dividir (ou não)",
   "1 litro de respeito"
  ]
 ],
 [
  "🍌 Frutas",
  [
   "banana fatiada",
   "morango fresquinho",
   "manga docinha",
   "kiwi pra dar o azedinho"
  ]
 ],
 [
  "✨ Cobertura",
  [
   "leite ninho polvilhado",
   "granola crocante",
   "leite condensado em fio",
   "paçoca esfarelada",
   "amendoim torrado"
  ]
 ],
 [
  "🍫 Extra",
  [
   "nutella generosa",
   "brigadeiro de colher",
   "confete colorido",
   "bis picadinho"
  ]
 ]
];
const FINAIS = [
 "Açaí geladinho assim cura até mau humor. Palavra do M4 BOT! 🫐",
 "Come devagar pra não dar aquela dorzinha na testa, hein."
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'acai',
  aliases: [],
  description: "Açaí montado na sorte",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Açaí montado pelo destino, do jeitinho que o Brasil gosta:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "comida" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `🫐 *MONTE SEU AÇAÍ*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
