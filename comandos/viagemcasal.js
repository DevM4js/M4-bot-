// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const SECOES = [
 [
  "📍 O destino",
  [
   "praia tranquila no litoral nordestino",
   "cidadezinha histórica de Minas",
   "serra com lareira e fondue",
   "cachoeiras e trilhas no interior",
   "capital gastronômica pra comer bem",
   "pousada no campo sem sinal de celular"
  ]
 ],
 [
  "🧳 Duração ideal",
  [
   "bate e volta de fim de semana",
   "3 dias pra desligar de verdade",
   "uma semana inteira de romance"
  ]
 ],
 [
  "📸 Foto obrigatória",
  [
   "beijo com o pôr do sol ao fundo",
   "os dois de chapéu de turista, sem vergonha",
   "café da manhã da pousada, bem caprichado",
   "a placa da cidade com os dois apontando"
  ]
 ]
];
const FINAIS = [
 "Comecem a juntar no cofrinho hoje: viagem a dois é investimento em memória. 🧳",
 "Se o destino não couber no bolso agora, vale sonhar e planejar juntos."
];
const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
module.exports = {
  name: 'viagemcasal',
  aliases: [],
  description: "Destino de viagem pro casal",
  async run(sock, msg, args) {
    const eu = msg.pushName || 'Você';
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'seu amor';
    if (alvoInfo.mentions.length) b = alvoInfo.texto;
    else if (alvoInfo.texto) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const intro = "Destino dos sonhos sorteado pra {a} e {b}:".split('{a}').join(a).split('{b}').join(b);
    const linhas = SECOES.map(([rotulo, opcoes]) =>
      rotulo.split('{a}').join(a).split('{b}').join(b) + ': *' + sortear(opcoes) + '*');
    const cabeca = "casal" === 'comida' && alvoInfo.temAlvo ? '\n👤 Pedido de ' + alvoInfo.texto : '';
    const texto = `✈️ *VIAGEM DE CASAL*\n━━━━━━━━━━━━━━━\n${intro}${cabeca}\n\n${linhas.join('\n')}\n\n💬 ${sortear(FINAIS)}`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
