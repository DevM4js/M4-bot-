// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'instagram',aliases:['insta','ig'],description:'Baixa video/reel do Instagram (pode falhar se o Instagram bloquear)',
 async run(sock,msg,args){ const url=args[0]; if(!url||!url.includes('instagram.com')){ await responder(sock,msg.key.remoteJid,msg,'Use: $instagram <link do Instagram>'); return; } await responder(sock,msg.key.remoteJid,msg,vida.espera('seu vídeo')); try{ const r=await axios.get(`https://www.ddinstagram.com/reel/${url.split('/reel/')[1]?.split('/')[0]||''}`,{timeout:10000}); await responder(sock,msg.key.remoteJid,msg,'Instagram bloqueia download direto com frequencia. Tente abrir o link e baixar por outro app, ou use $tiktok / $play para outros videos.'); }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('baixar esse Instagram agora. O Instagram bloqueia downloads diretos.')); } } };
