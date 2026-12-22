// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
// $packfig: pacote com 5 figurinhas aleatorias de uma vez.
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const apis = require('../utils/apis');
const axios = require('axios');
const rede = require('../utils/rede');
const nekosBest = async cat => { const r = await axios.get(apis.get('nekosbest') + '/api/v2/' + cat, { timeout: 8000, headers: { 'User-Agent': rede.UA_APP } }); return r.data.results[0].url; };
const { makeSticker } = require('../utils/sticker');
module.exports = { name: 'packfig', aliases: ['pacotedefig','packdefig','figpack'], description: 'Pacote com 5 figurinhas aleatorias',
 async run(sock, msg) {
  const jid = msg.key.remoteJid;
  await responder(sock, jid, msg, '🎁 Preparando seu pacote com 5 figurinhas... segura aí! 🎨');
  const fontes = [
    async () => nekosBest('waifu'),
    async () => nekosBest('neko'),
    async () => apis.get('gato') + '/cat',
    async () => (await axios.get(apis.get('cachorro') + '/api/breeds/image/random', { timeout: 10000 })).data.message,
    async () => nekosBest('kitsune'),
    async () => nekosBest('husbando'),
  ];
  let enviadas = 0;
  for (let i = 0; i < 5; i++) {
    const f = fontes[Math.floor(Math.random() * fontes.length)];
    try {
      const url = await f();
      const img = await axios.get(url, { responseType: 'arraybuffer', timeout: 15000, headers: rede.headersParaUrl(url) });
      if (await makeSticker(sock, jid, Buffer.from(img.data), msg)) enviadas++;
    } catch (e) { /* tenta a proxima do pacote */ }
  }
  if (!enviadas) await responder(sock, jid, msg, vida.erro('montar o pacote de figurinhas agora.'));
  else await responder(sock, jid, msg, `🎁 Pacote entregue: *${enviadas} figurinha(s)*! Salva as que você gostou 😄`);
 } };
