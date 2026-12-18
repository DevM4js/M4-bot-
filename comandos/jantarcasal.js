// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🥗 Entrada",
  [
   "bruschetta de tomate com manjericão",
   "salada caesar caprichada",
   "queijos e torradinhas com geleia",
   "sopa cremosa de abóbora"
  ]
 ],
 [
  "🍝 Prato principal",
  [
   "macarrão ao molho branco com camarão",
   "risoto de cogumelos",
   "frango grelhado com molho de maracujá",
   "pizza caseira feita a quatro mãos",
   "strogonoff com arroz soltinho e batata palha"
  ]
 ],
 [
  "🍮 Sobremesa",
  [
   "petit gâteau com sorvete",
   "mousse de maracujá",
   "morango com chocolate derretido",
   "pudim lisinho sem furinhos"
  ]
 ],
 [
  "🕯️ Clima",
  [
   "vela acesa e luz baixa",
   "playlist romântica de fundo",
   "celular longe da mesa",
   "flores num copo virando vasinho"
  ]
 ]
];
const FINAIS = [
 "Quem cozinha ganha ponto extra no coração. Quem lava a louça, o dobro! 😄",
 "Jantar feito em casa com carinho bate restaurante caro, fácil."
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'jantarcasal',
  aliases: [],
  description: "Cardápio de jantar pro casal",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Jantar romântico montado pra {a} e {b}, sem precisar de restaurante chique:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "casal" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `🍽️ *JANTAR ROMÂNTICO*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
