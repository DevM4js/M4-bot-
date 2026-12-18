// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🍰 A escolhida",
  [
   "pudim de leite condensado lisinho",
   "brigadeiro de colher",
   "mousse de limão azedinho",
   "bolo de cenoura com cobertura de chocolate",
   "pavê de biscoito (é pra ver ou pra comer?)",
   "açaí com leite ninho",
   "sorvete de creme com calda quente"
  ]
 ],
 [
  "✨ Toque final",
  [
   "granulado por cima, sem economia",
   "morango fresquinho pra enfeitar",
   "uma colherada extra pra quem fez",
   "servir geladinho, do jeito certo"
  ]
 ]
];
const FINAIS = [
 "Sobremesa é a parte mais importante da refeição. Ciência não prova, mas a gente sabe. 🍬",
 "Dividiu com alguém? Ganhou ponto de pessoa boa no grupo!"
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'sobremesa',
  aliases: [],
  description: "Sobremesa sorteada",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Sobremesa sorteada pra adoçar o dia:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "comida" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `🍮 *SOBREMESA*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
