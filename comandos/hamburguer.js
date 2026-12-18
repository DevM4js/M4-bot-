// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🥩 Carne",
  [
   "blend suculento de 180g",
   "frango empanado crocante",
   "dois smash fininhos na chapa",
   "costela desfiada com barbecue",
   "hambúrguer de grão-de-bico temperado"
  ]
 ],
 [
  "🧀 Queijo",
  [
   "cheddar derretido escorrendo",
   "muçarela gratinada",
   "queijo coalho na chapa",
   "catupiry cremoso"
  ]
 ],
 [
  "🥬 Extras",
  [
   "bacon crocante",
   "cebola caramelizada",
   "alface e tomate fresquinhos",
   "ovo frito com gema mole",
   "picles pra dar o azedinho"
  ]
 ],
 [
  "🍟 Acompanhamento",
  [
   "batata frita com páprica",
   "onion rings douradinhos",
   "batata rústica com alecrim"
  ]
 ]
];
const FINAIS = [
 "Esse hambúrguer merece foto antes da primeira mordida. 📸",
 "Montou diferente? Chama de novo e o destino monta outro!"
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'hamburguer',
  aliases: [],
  description: "Hambúrguer montado na sorte",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Hambúrguer artesanal montado pelo destino, camada por camada:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "comida" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `🍔 *MONTE SEU HAMBÚRGUER*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
