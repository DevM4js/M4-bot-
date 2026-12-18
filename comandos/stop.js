// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim();
const ativo={};
module.exports={name:'stop',aliases:[],description:'STOP/Adedonha: 5 categorias com a mesma letra',
 async run(sock,msg,args){const jid=msg.key.remoteJid;const texto=args.join(' ');
  if(ativo[jid]&&texto){const a=ativo[jid];const seg=Math.round((Date.now()-a.inicio)/1000);
   const partes=texto.split(',').map(s=>norm(s));
   const cats=['nome','animal','fruta','cidade','objeto'];
   if(partes.length<5){await responder(sock,jid,msg,'✍️ Manda as 5 separadas por vírgula:\n*$stop nome, animal, fruta, cidade, objeto*\n(tudo com a letra *'+a.letra+'*)');return;}
   let pts=0;const linhas=partes.slice(0,5).map((p,i)=>{const ok=p.startsWith(a.letra.toLowerCase())&&p.length>=2;if(ok)pts+=10;return (ok?'✅':'❌')+' '+cats[i]+': '+p;});
   delete ativo[jid];
   await responder(sock,jid,msg,'🛑 *STOP!* ⏱️ '+seg+' segundos\n━━━━━━━━━━━━━━━\n'+linhas.join('\n')+'\n\n🏆 Total: *'+pts+'/50 pontos*'+(pts===50?' — PERFEITO! 🎉':'')+'\n👉 Manda *$stop* pra nova letra!');
   return;}
  const letra='ABCDEFGHIJLMNOPRSTUV'[Math.floor(Math.random()*21)];
  ativo[jid]={letra,inicio:Date.now()};
  await responder(sock,jid,msg,'🛑 *STOP / ADEDONHA*\n━━━━━━━━━━━━━━━\n\n🔠 Letra: *'+letra+'*\n⏱️ Valendo! Complete rápido:\n\n1️⃣ Nome\n2️⃣ Animal\n3️⃣ Fruta\n4️⃣ Cidade\n5️⃣ Objeto\n\n✍️ Responda tudo junto:\n*$stop nome, animal, fruta, cidade, objeto*');
 }};
