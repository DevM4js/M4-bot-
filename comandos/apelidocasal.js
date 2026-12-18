// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "💖 Apelido de {a}",
  [
   "mozão",
   "vida",
   "meu bem",
   "princesa/príncipe",
   "docinho",
   "meu chuchu"
  ]
 ],
 [
  "💘 Apelido de {b}",
  [
   "amorzinho",
   "meu dengo",
   "fofura",
   "meu anjo",
   "coração",
   "meu tudão"
  ]
 ],
 [
  "✨ Apelido do casal",
  [
   "os pombinhos",
   "casalzão",
   "duo do amor",
   "par perfeito",
   "os apaixonados"
  ]
 ]
];
const FINAIS = [
 "Usem sem moderação: apelido fofo é tempero de relacionamento! 🥰",
 "Se um não gostar, o M4 BOT sorteia outro na hora. É só chamar de novo!"
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'apelidocasal',
  aliases: [],
  description: "Apelidos fofos pro casal",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Apelidos oficiais de {a} e {b}, aprovados pelo cupido do M4 BOT:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "casal" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `💑 *APELIDOS DO CASAL*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
