// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🍞 Base",
  [
   "pão francês fresquinho com manteiga",
   "tapioca de queijo coalho",
   "cuscuz nordestino com ovo",
   "pão de queijo quentinho",
   "bolo de fubá da vovó",
   "panqueca com mel"
  ]
 ],
 [
  "🍳 Acompanhamento",
  [
   "ovos mexidos cremosos",
   "queijo minas frescal",
   "presunto e queijo na chapa",
   "fruta picada com aveia",
   "requeijão cremoso"
  ]
 ],
 [
  "☕ Pra beber",
  [
   "café coado bem forte",
   "suco de laranja natural",
   "vitamina de banana",
   "chocolate quente",
   "leite com café do jeitinho de casa"
  ]
 ]
];
const FINAIS = [
 "Café da manhã reforçado: o dia já começa ganhando. 🌅",
 "Se der preguiça de fazer tudo, escolhe dois itens e tá valendo!"
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'cafedamanha',
  aliases: [],
  description: "Cardápio de café da manhã sorteado",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Café da manhã de campeão(ã) sorteado pra começar o dia:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "comida" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `☕ *CAFÉ DA MANHÃ*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
