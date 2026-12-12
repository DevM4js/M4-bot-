// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const axios=require('axios');
const vida=require('../utils/vida');
const { makeSticker }=require('../utils/sticker');
const CP=s=>{ let c=''; for(const ch of s){ c+=ch.codePointAt(0).toString(16); } return c; };
module.exports={name:'emojimix',aliases:['emix'],description:'Mistura 2 emojis e vira figurinha (Emoji Kitchen, gratis)',
 async run(sock,msg,args){ const a=args[0], b=args[1]; if(!a||!b){ await responder(sock,msg.key.remoteJid,msg,'Use: $emojimix 😂 ❤️\nMistura os dois emojis numa figurinha.'); return; }
  const datas=['20250101','20240401','20231001'];
  await responder(sock,msg.key.remoteJid,msg,vida.esperaFigurinha());
  for(const d of datas){ const url=`https://www.gstatic.com/android/keyboard/emojikitchen/${d}/u${CP(a)}/u${CP(a)}_u${CP(b)}.png`;
   try{ const r=await axios.get(url,{responseType:'arraybuffer',timeout:12000}); if(r.data&&r.data.length>1000){ await makeSticker(sock,msg.key.remoteJid,Buffer.from(r.data),msg); return; } }catch(e){} }
  await responder(sock,msg.key.remoteJid,msg,'Nao deu para misturar esses dois emojis. Tenta outra combinacao.'); } };
