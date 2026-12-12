// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'tiktokmp3',aliases:['ttmp3'],description:'Baixa so o audio MP3 do TikTok',
 async run(sock,msg,args){ const url=args[0]; if(!url||!url.includes('tiktok')){ await responder(sock,msg.key.remoteJid,msg,'Use: $tiktokmp3 <link do TikTok>'); return; } await responder(sock,msg.key.remoteJid,msg,vida.espera('seu áudio')); try{ const r=await axios.get(`${apis.get('tiktok')}/api/?url=${encodeURIComponent(url)}`,{timeout:15000}); const d=r.data?.data; if(!d?.music){ await responder(sock,msg.key.remoteJid,msg,'Esse TikTok nao tem audio para baixar.'); return; } await sock.sendMessage(msg.key.remoteJid,{audio:{url:d.music},mimetype:'audio/mp4',fileName:'tiktok.mp3'},{quoted:msg}); }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('baixar o MP3 agora.')); } } };
