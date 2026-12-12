// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const axios=require('axios');
module.exports={name:'encurtalink',aliases:['encurtar'],description:'Encurta um link (gratis, sem chave)',
 async run(sock,msg,args){ const url=args[0]||''; if(!/^https?:\/\//.test(url)){ await responder(sock,msg.key.remoteJid,msg,'Use: $encurtalink <link>\nEx: $encurtalink https://google.com'); return; }
  try{ const r=await axios.get('https://is.gd/create.php',{params:{format:'simple',url:url},timeout:12000});
   const curto=String(r.data||'').trim(); if(!curto.startsWith('http')) throw new Error('falhou');
   await responder(sock,msg.key.remoteJid,msg,`🔗 *Link encurtado:*\n\n${curto}\n\nOriginal: ${url}`);
  }catch(e){ await responder(sock,msg.key.remoteJid,msg,vida.erro('encurtar esse link agora.')); } } };
