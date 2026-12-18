// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
module.exports={name:'geradorusuario',aliases:[],description:'Gera ideias de nome de usuário/nick',
 async run(sock,msg,args){ const jid=msg.key.remoteJid;
  const base=args.join('').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
  if(!base){ await responder(sock,jid,msg,'🎮 *GERADOR DE USUÁRIO*\n━━━━━━━━━━━━━━━\n📌 Exemplo:\n$geradorusuario vinicius'); return; }
  const pre=['o','eu','sou','real','hey','its','x','the','sr','dr'];
  const pos=['oficial','play','games','br','real','pro','yt','gg','fps','lenda','mito','rei','zera','clutch'];
  const num=()=>Math.floor(Math.random()*900+10);
  const ideias=new Set();
  while(ideias.size<10){ const tipo=Math.floor(Math.random()*5); let n='';
   if(tipo===0) n=base+'.'+pos[Math.floor(Math.random()*pos.length)];
   else if(tipo===1) n=pre[Math.floor(Math.random()*pre.length)]+base;
   else if(tipo===2) n=base+num();
   else if(tipo===3) n=base+'_'+pos[Math.floor(Math.random()*pos.length)];
   else n='x'+base+'x';
   ideias.add(n); }
  await responder(sock,jid,msg,'🎮 *IDEIAS DE USUÁRIO*\n━━━━━━━━━━━━━━━\n'+[...ideias].map(n=>'• @'+n).join('\n')+'\n\n💡 Testa a disponibilidade na rede que você quer!'); } };
