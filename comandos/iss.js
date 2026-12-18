// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $iss: onde esta a Estacao Espacial Internacional agora.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const axios = require('axios');
const apis = require('../utils/apis');
module.exports = { name: 'iss', aliases: ['estacaoespacial','sateliteiss'], description: 'Onde esta a Estacao Espacial agora',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  try {
    const r = await axios.get(apis.get('iss') + '/v1/satellites/25544', { timeout: 12000 });
    const d = r.data || {};
    if (d.latitude === undefined) throw new Error('vazio');
    const lat = Number(d.latitude), lon = Number(d.longitude);
    await responder(sock, jid, msg, `🛰️ *ESTAÇÃO ESPACIAL (ISS)*\n━━━━━━━━━━━━━━━\n📍 Latitude ${lat.toFixed(2).replace('.', ',')} | Longitude ${lon.toFixed(2).replace('.', ',')}\n🏔️ Altitude: ${Math.round(d.altitude)} km\n🚀 Velocidade: ${Math.round(d.velocity).toLocaleString('pt-BR')} km/h\n${d.visibility === 'eclipsed' ? '🌑 Agora ela tá na sombra da Terra.' : '☀️ Agora ela tá no lado iluminado da Terra.'}\n🗺️ Ver no mapa: https://www.google.com/maps?q=${lat},${lon}\n━━━━━━━━━━━━━━━\nEla dá uma volta na Terra a cada ~93 minutos, com astronautas a bordo! 👨‍🚀`);
  } catch (e) {
    await responder(sock, jid, msg, vida.erro('localizar a estação espacial agora. Tenta de novo daqui a pouco.'));
  }
 } };
