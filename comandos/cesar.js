// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'cesar',aliases:[],description:'Cifra de César: codifica e decodifica',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const shift=parseInt(args[0]); const t=args.slice(1).join(' ');
  if(isNaN(shift)||!t){ await responder(sock,jid,msg,'🏛️ *CIFRA DE CÉSAR*\n━━━━━━━━━━━━━━━\nA cifra que Júlio César usava nas cartas de guerra!\n\n📌 Codificar: $cesar 3 ataque ao amanhecer\n📌 Decodificar: $cesar -3 dwdtxh dr dpdqkhfhu'); return; }
  const s=((shift%26)+26)%26;
  const out=t.replace(/[a-zA-Z]/g,c=>{ const base=c<='Z'?65:97; return String.fromCharCode((c.charCodeAt(0)-base+s)%26+base); });
  await responder(sock,jid,msg,'🏛️ *CIFRA DE CÉSAR* (deslocamento '+shift+')\n━━━━━━━━━━━━━━━\n🔐 '+out); } };
