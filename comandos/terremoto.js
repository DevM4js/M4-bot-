// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $terremoto: ultimos terremotos fortes no mundo (USGS, gratis).
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'terremoto', aliases: ['terremotos','sismo','abalosismico'], description: 'Ultimos terremotos fortes no mundo (USGS)',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  try {
    const r = await axios.get(apis.get('usgs') + '/earthquakes/feed/v1.0/summary/4.5_day.geojson', { timeout: 15000 });
    const lista = ((r.data && r.data.features) || []).slice(0, 6);
    if (!lista.length) throw new Error('vazio');
    const linhas = lista.map((f) => {
      const p = f.properties || {};
      const quando = new Date(p.time).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      const emoji = p.mag >= 7 ? '🚨' : p.mag >= 6 ? '🔴' : p.mag >= 5 ? '🟠' : '🟡';
      return `${emoji} *Magnitude ${Number(p.mag).toFixed(1).replace('.', ',')}* — ${p.place}\n🕐 ${quando}${p.tsunami ? ' | 🌊 alerta de tsunami' : ''}`;
    });
    await responder(sock, jid, msg, '🌍 *TERREMOTOS FORTES (últimas 24h)*\n━━━━━━━━━━━━━━━\n' + linhas.join('\n\n') + '\n━━━━━━━━━━━━━━━\nFonte: USGS (serviço geológico dos EUA). Só magnitude 4,5 pra cima.');
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('buscar os terremotos agora. Tenta de novo daqui a pouco.'));
  }
 } };
