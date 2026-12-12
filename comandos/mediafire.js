// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'mediafire',aliases:['mf'],description:'Pega o link direto de download do MediaFire',
 async run(sock,msg,args){ const url=args[0]||''; if(!url.includes('mediafire.com')){ await responder(sock,msg.key.remoteJid,msg,'Use: $mediafire <link do MediaFire>'); return; }
  await responder(sock,msg.key.remoteJid,msg,vida.espera('seu download'));
  try{ const r=await axios.get(url,{timeout:15000,headers:{'User-Agent':'Mozilla/5.0'}});
   const m=String(r.data).match(/https:\/\/download[0-9]*\.mediafire\.com\/[^"'\\s]+/);
   if(!m){ await responder(sock,msg.key.remoteJid,msg,vida.erro('extrair o download desse link do MediaFire.')); return; }
   await responder(sock,msg.key.remoteJid,msg,`📥 *MediaFire — download direto*\n\n🔗 ${m[0]}`); 
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('abrir esse link do MediaFire agora.')); } } };
