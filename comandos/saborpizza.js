// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🍕 Sabor",
  [
   "calabresa com cebola roxa",
   "portuguesa completa",
   "quatro queijos derretendo",
   "frango com catupiry",
   "margherita clássica",
   "bacon com milho",
   "atum com cebola",
   "vegetariana caprichada"
  ]
 ],
 [
  "🧀 Borda",
  [
   "borda recheada de catupiry",
   "borda de cheddar",
   "sem borda, massa fininha",
   "borda crocante com gergelim"
  ]
 ],
 [
  "🥤 Pra acompanhar",
  [
   "refrigerante bem gelado",
   "suco de uva integral",
   "água com gás e limão"
  ]
 ]
];
const FINAIS = [
 "Pizza sorteada é pizza sem discussão no grupo. Quem reclamar, paga a próxima! 😄",
 "Metade de outro sabor também vale, a gente não conta pra ninguém."
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'saborpizza',
  aliases: [],
  description: "Sabor de pizza sorteado",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "A pizza de hoje já foi decidida pelo destino:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "comida" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `🍕 *PIZZA DO DIA*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
