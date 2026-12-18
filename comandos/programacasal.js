// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "🎯 O programa",
  [
   "pôr do sol no mirante da cidade",
   "cinema com pipoca gigante",
   "piquenique no parque",
   "feirinha de artesanato e pastel",
   "boliche valendo sobremesa",
   "passeio de bicicleta sem destino"
  ]
 ],
 [
  "🕐 Melhor horário",
  [
   "no fim da tarde, pra pegar o céu bonito",
   "de manhãzinha, com a cidade vazia",
   "à noite, com tudo iluminado",
   "no sábado sem pressa nenhuma"
  ]
 ],
 [
  "💡 Toque especial",
  [
   "levar uma cartinha escrita à mão",
   "tirar uma foto pra guardar de lembrança",
   "desligar o celular por 1 hora",
   "terminar com sorvete, sempre"
  ]
 ]
];
const FINAIS = [
 "Programa bom é programa feito junto: o resto é detalhe. 💞",
 "Se chover, vale trocar por filme em casa com cobertor. Plano B aprovado!"
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'programacasal',
  aliases: [],
  description: "Sorteia um programa pro casal",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Programa sorteado pra {a} e {b} saírem da rotina:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "casal" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `🎡 *PROGRAMA DE CASAL*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
