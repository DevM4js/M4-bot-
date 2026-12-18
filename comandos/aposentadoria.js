// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $aposentadoria <idade> <sexo> <anos contribuicao>: regra geral INSS.
const { responder } = require('../utils/header');
module.exports = { name: 'aposentadoria', aliases: ['aposentadoriaidade','quandoaposento'], description: 'Regra geral da aposentadoria: $aposentadoria 50 m 25',
 async run(sock, msg, args) {
  const idade = parseInt(args[0]);
  const sexo = String(args[1] || '').toLowerCase();
  const anos = parseFloat(String(args[2] || '').replace(',', '.'));
  const mulher = sexo.startsWith('f') || sexo.startsWith('m') && sexo.includes('ulher');
  if (!(idade > 0) || !sexo || !(anos >= 0)) { await responder(sock, msg.key.remoteJid, msg, '👴 *APOSENTADORIA (regra geral)*\n━━━━━━━━━━━━━━━\nUse: $aposentadoria <idade> <f ou m> <anos de contribuição>\nEx: $aposentadoria 50 f 25'); return; }
  const idadeMin = mulher ? 62 : 65;
  const anosMin = mulher ? 15 : 20;
  const faltaIdade = Math.max(0, idadeMin - idade);
  const faltaAnos = Math.max(0, anosMin - anos);
  const falta = Math.max(faltaIdade, faltaAnos);
  const veredito = falta === 0
    ? '🎉 Pela regra geral, você *já cumpre* idade e tempo mínimo!'
    : `⏳ Faltam cerca de *${falta} ${falta === 1 ? 'ano' : 'anos'}* pela regra geral (idade mínima ${idadeMin} e ${anosMin} anos de contribuição).`;
  await responder(sock, msg.key.remoteJid, msg, `👴 *APOSENTADORIA — REGRA GERAL*\n━━━━━━━━━━━━━━━\n🎂 Idade: ${idade} | ${mulher ? 'Mulher' : 'Homem'} | Contribuição: ${anos} anos\n\n${veredito}\n━━━━━━━━━━━━━━━\nRegra geral pós-reforma (EC 103/2019). Existem regras de transição, aposentadoria especial, rural e por pontos que podem antecipar — o cálculo oficial é no Meu INSS.`);
 } };
