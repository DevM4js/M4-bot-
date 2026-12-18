// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const TITULOS = ['💑 *NOME DO CASAL*', '💘 *SHIP NAME OFICIAL*', '💞 *NOME DE CASAL DE NOVELA*'];
function metade(nome, inicio) {
  const limpo = nome.replace(/[^A-Za-zÀ-ÿ]/g, '');
  if (!limpo) return 'Amor';
  const corte = Math.max(2, Math.ceil(limpo.length / 2));
  return inicio ? limpo.slice(0, corte) : limpo.slice(-corte);
}
module.exports = {
  name: 'nomecasal',
  aliases: [],
  description: 'Ship name: mistura os nomes do casal',
  async run(sock, msg, args) {
    const eu = (msg.pushName || 'Você').split(' ')[0];
    const alvoInfo = await resolverAlvo(sock, msg, args, '');
    let a = eu, b = 'Amor';
    if (alvoInfo.texto && !alvoInfo.mentions.length) {
      const partes = alvoInfo.texto.split(/\s+(?:e|&|\+)\s+|,/i).map(s => s.trim()).filter(Boolean);
      if (partes.length >= 2) { a = partes[0]; b = partes[1]; } else b = partes[0];
    }
    const opcao1 = metade(a, true) + metade(b, false).toLowerCase();
    const opcao2 = metade(b, true) + metade(a, false).toLowerCase();
    const ship = opcao1[0].toUpperCase() + opcao1.slice(1);
    const ship2 = opcao2[0].toUpperCase() + opcao2.slice(1);
    const alvoTxt = alvoInfo.mentions.length ? alvoInfo.texto : b;
    const texto = `${TITULOS[Math.floor(Math.random() * TITULOS.length)]}\n━━━━━━━━━━━━━━━\n💑 ${a} + ${alvoTxt} = *${ship}*!\n🔀 Alternativa: *${ship2}*\n\n💬 Nome de casal aprovado pelo cupido do M4 BOT. Agora é oficial: usem na bio! 🥰`;
    if (alvoInfo.mentions.length) await sock.sendMessage(msg.key.remoteJid, { text: texto, mentions: alvoInfo.mentions }, { quoted: msg });
    else await responder(sock, msg.key.remoteJid, msg, texto);
  },
};
