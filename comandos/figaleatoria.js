// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const { makeSticker } = require('../utils/sticker');
const axios=require('axios');
module.exports={name:'figaleatoria',aliases:['figrandom','stickeraleatorio','figrand','randomfig'],description:'O bot manda uma figurinha aleatoria',
 async run(sock,msg){
  const jid=msg.key.remoteJid;
  const fontes=[
    async()=>{ const r=await axios.get(apis.get('waifu')+'/sfw/waifu',{timeout:10000}); return r.data.url; },
    async()=>{ return apis.get('gato')+'/cat'; },
    async()=>{ const r=await axios.get(apis.get('cachorro')+'/api/breeds/image/random',{timeout:10000}); return r.data.message; },
    async()=>{ const r=await axios.get(apis.get('waifu')+'/sfw/neko',{timeout:10000}); return r.data.url; },
  ];
  const f=fontes[Math.floor(Math.random()*fontes.length)];
  await responder(sock,jid,msg,vida.esperaFigurinha());
  try{
    const url=await f();
    const img=await axios.get(url,{responseType:'arraybuffer',timeout:15000});
    await makeSticker(sock,jid,Buffer.from(img.data),msg);
  }catch(e){ await responder(sock,jid,msg,vida.erro('buscar uma figurinha aleatoria agora.')); }
 } };
