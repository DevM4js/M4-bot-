// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
const { makeSticker }=require('../utils/sticker');
module.exports={name:'ttp',aliases:['textosticker'],description:'Texto vira figurinha (gratis, sem API)',
 async run(sock,msg,args){ const txt=args.join(' '); if(!txt){ await responder(sock,msg.key.remoteJid,msg,'Use: $ttp <texto>\nEx: $ttp Bom dia'); return; }
  const url='https://dummyimage.com/512x512/25D366/ffffff.png&text='+encodeURIComponent(txt.slice(0,30));
  await responder(sock,msg.key.remoteJid,msg,vida.esperaFigurinha());
  try{ const r=await axios.get(url,{responseType:'arraybuffer',timeout:12000}); await makeSticker(sock,msg.key.remoteJid,Buffer.from(r.data),msg); }
  catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('criar a figurinha de texto agora.')); } } };
