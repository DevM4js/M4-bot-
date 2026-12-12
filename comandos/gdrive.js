// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'gdrive',aliases:['drive'],description:'Converte link do Google Drive em link direto de download',
 async run(sock,msg,args){ const url=args[0]||''; const m=url.match(/\/d\/([a-zA-Z0-9_-]+)/)||url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if(!m){ await responder(sock,msg.key.remoteJid,msg,'Use: $gdrive <link do Google Drive>\nEx: $gdrive https://drive.google.com/file/d/ID/view'); return; }
  await responder(sock,msg.key.remoteJid,msg,`📥 *Google Drive — download direto*\n\n🔗 https://drive.google.com/uc?export=download&id=${m[1]}\n\nCole esse link no navegador que o download comeca.`); } };
