// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const { makeSticker } = require('../utils/sticker');
const axios=require('axios');
const rede=require('../utils/rede');
const nekosBest=async cat=>{ const r=await axios.get(apis.get('nekosbest')+'/api/v2/'+cat,{timeout:8000,headers:{'User-Agent':rede.UA_APP}}); return r.data.results[0].url; };
module.exports={name:'figaleatoria',aliases:['figrandom','stickeraleatorio','figrand','randomfig'],description:'O bot manda uma figurinha aleatoria',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  const fontes=[
    async()=>nekosBest('waifu'),
    async()=>{ return apis.get('gato')+'/cat'; },
    async()=>{ const r=await axios.get(apis.get('cachorro')+'/api/breeds/image/random',{timeout:10000}); return r.data.message; },
    async()=>nekosBest('neko'),
  ];
  const f=fontes[Math.floor(Math.random()*fontes.length)];
  await responder(sock,jid,msg,vida.esperaFigurinha());
  try{
    const url=await f();
    const img=await axios.get(url,{responseType:'arraybuffer',timeout:15000,headers:rede.headersParaUrl(url)});
    await makeSticker(sock,jid,Buffer.from(img.data),msg);
  }catch(e){ await responder(sock,jid,msg,vida.erro('buscar uma figurinha aleatoria agora.')); }
 } };
