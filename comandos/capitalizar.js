// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'capitalizar',aliases:[],description:'Deixa o texto em Título Bonito',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const t=args.join(' ').trim();
  if(!t){ await responder(sock,jid,msg,'🔤 *CAPITALIZAR*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$capitalizar o senhor dos anéis e a sociedade do anel'); return; }
  const menores=['de','da','do','das','dos','e','em','a','o','as','os','ao','à','para','com','por','um','uma','no','na','nos','nas'];
  const out=t.toLowerCase().split(/\s+/).map((p,i)=>i>0&&menores.includes(p)?p:p.charAt(0).toUpperCase()+p.slice(1)).join(' ');
  await responder(sock,jid,msg,'🔤 *CAPITALIZADO*\n━━━━━━━━━━━━━━━\n'+out); } };
