// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'aniversario',aliases:['niver'],description:'Lembra os aniversarios do grupo',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const sub=(args[0]||'').toLowerCase();
  const all=db.read('aniversarios.json',{}); const list=all[jid]||[];
  if(sub==='add'){ const nome=args[1], data=args[2]; if(!nome||!/^\d{2}\/\d{2}$/.test(data||'')){ await responder(sock,jid,msg,'Use: $aniversario add <nome> <dia/mes>\nEx: $aniversario add Ana 15/03'); return; } list.push({nome:nome,data:data}); all[jid]=list; db.write('aniversarios.json',all); await responder(sock,jid,msg,`🎂 Aniversario de *${nome}* (${data}) salvo!`); return; }
  if(!list.length){ await responder(sock,jid,msg,'🎂 Nenhum aniversario salvo aqui.\nUse: $aniversario add <nome> <dia/mes>'); return; }
  const hoje=new Date(); const hj=String(hoje.getDate()).padStart(2,'0')+'/'+String(hoje.getMonth()+1).padStart(2,'0');
  const hojeAniv=list.filter(x=>x.data===hj);
  await responder(sock,jid,msg,'🎂 *Aniversarios:*\n\n'+list.map(x=>`${x.nome} — ${x.data}${x.data===hj?' 🎉 HOJE!':''}`).join('\n')+(hojeAniv.length?'\n\n🎉 Hoje e aniversario de: '+hojeAniv.map(x=>x.nome).join(', ')+'!':'') ); } };
