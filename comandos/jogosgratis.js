// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $jogosgratis: jogos gratis da semana na Epic Games.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
function dataBR(iso) {
  const d = new Date(iso);
  return isNaN(d) ? '' : d.toLocaleDateString('pt-BR');
}
module.exports = { name: 'jogosgratis', aliases: ['jogogratis','epicgratis','freegames'], description: 'Jogos gratis da Epic Games agora',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  await responder(sock, jid, msg, vida.espera('os jogos grátis'));
  try {
    const r = await axios.get(apis.get('epic') + '/freeGamesPromotions', { params: { locale: 'pt-BR', country: 'BR', allowCountries: 'BR' }, timeout: 15000 });
    const elementos = (((r.data || {}).data || {}).Catalog || {}).searchStore?.elements || [];
    const agora = Date.now();
    const gratis = [], proximos = [];
    for (const jogo of elementos) {
      const promos = jogo.promotions || {};
      const atuais = (promos.promotionalOffers || []).flatMap((p) => p.promotionalOffers || []);
      const futuras = (promos.upcomingPromotionalOffers || []).flatMap((p) => p.promotionalOffers || []);
      const ehGratis = (o) => o && o.discountSetting && o.discountSetting.discountPercentage === 0;
      const atual = atuais.find(ehGratis);
      if (atual && new Date(atual.endDate).getTime() > agora) gratis.push({ jogo, fim: atual.endDate });
      else {
        const futura = futuras.find(ehGratis);
        if (futura) proximos.push({ jogo, inicio: futura.startDate });
      }
    }
    if (!gratis.length && !proximos.length) throw new Error('vazio');
    let texto = '🎮 *JOGOS GRÁTIS NA EPIC*\n━━━━━━━━━━━━━━━';
    if (gratis.length) texto += '\n🆓 *Pra resgatar agora:*\n' + gratis.map(({ jogo, fim }) => `• *${jogo.title}*${fim ? ' (até ' + dataBR(fim) + ')' : ''}`).join('\n');
    if (proximos.length) texto += '\n\n🔜 *Vem aí:*\n' + proximos.slice(0, 3).map(({ jogo, inicio }) => `• *${jogo.title}*${inicio ? ' (a partir de ' + dataBR(inicio) + ')' : ''}`).join('\n');
    texto += '\n━━━━━━━━━━━━━━━\nResgata em store.epicgames.com — depois de resgatar, o jogo é seu pra sempre! 🎉';
    await responder(sock, jid, msg, texto);
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('buscar os jogos grátis agora. Tenta de novo daqui a pouco.'));
  }
 } };
