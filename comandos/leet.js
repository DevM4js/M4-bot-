// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const MAPA={a:'4',e:'3',i:'1',o:'0',s:'5',t:'7',l:'1',g:'9',b:'8',z:'2',A:'4',E:'3',I:'1',O:'0',S:'5',T:'7',L:'1',G:'9',B:'8',Z:'2'};
module.exports={name:'leet',aliases:[],description:'Converte texto para linguagem leet (1337)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'👾 *LEET (1337)*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$leet você é um hacker'); return; }
  const out=t.split('').map(c=>MAPA[c]||c).join('');
  await responder(sock,jid,msg,'👾 *MODO HACKER*\n━━━━━━━━━━━━━━━\n'+out); } };
