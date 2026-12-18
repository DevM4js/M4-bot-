// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🍚 Base",
  [
   "arroz branco soltinho",
   "arroz com brócolis",
   "baião de dois",
   "arroz carreteiro",
   "macarrão alho e óleo"
  ]
 ],
 [
  "🥩 Proteína",
  [
   "frango grelhado temperado",
   "bife acebolado",
   "peixe empanado crocante",
   "feijoada leve de quarta",
   "omelete caprichado",
   "carne moída refogada"
  ]
 ],
 [
  "🥗 Acompanhamento",
  [
   "feijão carioca bem temperado",
   "salada colorida com tomate",
   "farofa crocante",
   "vinagrete fresquinho",
   "purê de batata cremoso",
   "legumes salteados"
  ]
 ],
 [
  "🧃 Pra beber",
  [
   "suco de maracujá gelado",
   "limonada com hortelã",
   "água bem gelada, que hidrata",
   "refrigerante só hoje, vai"
  ]
 ]
];
const FINAIS = [
 "Almoço completo assim dispensa até sobremesa. Quase. 😋",
 "Não gostou? Chama o comando de novo que o chef sorteia outro!"
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'almoco',
  aliases: [],
  description: "Cardápio de almoço sorteado",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Almoço sorteado de hoje, aprovado pelo chef do M4 BOT:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "comida" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `🍛 *ALMOÇO DO DIA*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
