// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const apis=require('../utils/apis');
const vida=require('../utils/vida');
const axios=require('axios');
const {baixarENormalizar}=require('../utils/video');
module.exports={name:'tiktok',aliases:['tt'],description:'Baixa video do TikTok (API gratis tikwm)',
 async run(sock,msg,args){ const url=args[0]; if(!url||!url.includes('tiktok')){ await responder(sock,msg.key.remoteJid,msg,'Use: $tiktok <link do TikTok>'); return; } await responder(sock,msg.key.remoteJid,msg,vida.espera('seu vídeo')); try{ const r=await axios.get(`${apis.get('tiktok')}/api/?url=${encodeURIComponent(url)}`,{timeout:15000}); const d=r.data?.data; if(!d?.play){ await responder(sock,msg.key.remoteJid,msg,vida.erro('baixar esse TikTok.')); return; } const video=await baixarENormalizar(d.play); await sock.sendMessage(msg.key.remoteJid,{video:video||{url:d.play},mimetype:'video/mp4',caption:`🎵 ${d.title||'TikTok'}`},{quoted:msg}); }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('baixar esse TikTok agora.')); } } };
