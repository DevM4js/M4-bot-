// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
const {baixarENormalizar}=require('../utils/video');
module.exports={name:'twitter',aliases:['x','tw'],description:'Baixa video/foto do X (Twitter) via API gratis',
 async run(sock,msg,args){ const url=args[0]||''; if(!/twitter\.com|x\.com/.test(url)){ await responder(sock,msg.key.remoteJid,msg,'Use: $twitter <link do X/Twitter>'); return; }
  await responder(sock,msg.key.remoteJid,msg,vida.espera('seu vídeo'));
  try{ const id=url.match(/status\/(\d+)/)?.[1]; if(!id) throw new Error('sem id');
   const r=await axios.get('https://api.fxtwitter.com/status/'+id,{timeout:15000});
   const t=r.data.tweet; const media=(t.media&&t.media.videos)||(t.media&&t.media.photos)||[];
   if(!media.length){ await responder(sock,msg.key.remoteJid,msg,`🐦 @${t.author?.screen_name||''}\n${t.text||''}\n\nEsse post nao tem video/foto para baixar.`); return; }
   const v=media[0]; const link=v.url||(v.variants&&v.variants[0]&&v.variants[0].url);
   if(v.type==='video'&&link){ const video=await baixarENormalizar(link); await sock.sendMessage(msg.key.remoteJid,{video:video||{url:link},mimetype:'video/mp4',caption:`🐦 ${t.text||''}`},{quoted:msg}); }
   else if(link) await sock.sendMessage(msg.key.remoteJid,{image:{url:link},caption:`🐦 ${t.text||''}`},{quoted:msg});
   else await responder(sock,msg.key.remoteJid,msg,vida.erro('baixar a midia desse post.'));
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('baixar esse post do X agora.')); } } };
