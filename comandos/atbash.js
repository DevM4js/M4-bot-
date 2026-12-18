// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'atbash',aliases:[],description:'Cifra Atbash: inverte o alfabeto',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🔄 *ATBASH*\n━━━━━━━━━━━━━━━\nCifra hebraica antiga: A↔Z, B↔Y, C↔X...\nAplicar de novo decodifica!\n\n📌 Exemplo:\n$atbash segredo'); return; }
  const out=t.replace(/[a-zA-Z]/g,c=>{ const base=c<='Z'?65:97; return String.fromCharCode(base+25-(c.charCodeAt(0)-base)); });
  await responder(sock,jid,msg,'🔄 *ATBASH*\n━━━━━━━━━━━━━━━\n🔐 '+out); } };
