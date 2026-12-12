// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r=require('../utils/rpg');
const db=require('../utils/db');
function loadClas(){ return db.read('cla.json',{}); }
function saveClas(c){ db.write('cla.json',c); }
module.exports={name:'clan',aliases:['cla','clã'],description:'Cria, entra e vê seu clã no RPG',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  const sub=(args[0]||'ver').toLowerCase();
  const clas=loadClas();
  if(sub==='lista'){ const nomes=Object.keys(clas); await responder(sock,msg.key.remoteJid,msg, nomes.length?`🏰 *CLÃS*\n\n${nomes.map(n=>`• ${n} — ${clas[n].membros.length} membro(s), líder: ${clas[n].liderNome||'?'}`).join('\n')}\n\nEntra com: $clan entrar <nome>`:'Ainda não tem nenhum clã! 😅\nCria o seu com: $clan criar <nome>'); return; }
  if(sub==='criar'){ const nome=args.slice(1).join(' ').trim(); if(!nome){ await responder(sock,msg.key.remoteJid,msg,'Use: $clan criar <nome>\nEx: $clan criar Lendários'); return; }
   if(u.cla){ await responder(sock,msg.key.remoteJid,msg,`Você já tá no clã ${u.cla}! Sai dele com $clan sair antes de criar outro.`); return; }
   if(clas[nome]){ await responder(sock,msg.key.remoteJid,msg,'Já existe um clã com esse nome 😅 Escolhe outro!'); return; }
   if(u.moedas<100){ await responder(sock,msg.key.remoteJid,msg,'Criar um clã custa 100 moedas e você não tem 😅\nTrabalha com $trabalhar e volta!'); return; }
   u.moedas-=100; u.cla=nome; r.save(id,u);
   clas[nome]={lider:id,liderNome:u.nome,membros:[id],criado:Date.now()}; saveClas(clas);
   await responder(sock,msg.key.remoteJid,msg,`🏰 O clã *${nome}* foi criado! 🎉\nVocê é o líder! Chama a galera com $clan entrar ${nome}`); return; }
  if(sub==='entrar'){ const nome=args.slice(1).join(' ').trim(); if(!nome){ await responder(sock,msg.key.remoteJid,msg,'Use: $clan entrar <nome>'); return; }
   if(u.cla){ await responder(sock,msg.key.remoteJid,msg,`Você já tá no clã ${u.cla}! Sai dele com $clan sair antes de entrar em outro.`); return; }
   if(!clas[nome]){ await responder(sock,msg.key.remoteJid,msg,'Esse clã não existe 😅\nVê a lista com $clan lista'); return; }
   u.cla=nome; r.save(id,u); clas[nome].membros.push(id); saveClas(clas);
   await responder(sock,msg.key.remoteJid,msg,`🏰 Bem-vindo(a) ao clã *${nome}*! 🎉`); return; }
  if(sub==='sair'){ if(!u.cla){ await responder(sock,msg.key.remoteJid,msg,'Você não tá em nenhum clã.'); return; }
   const nome=u.cla; const c=clas[nome];
   if(c){ c.membros=c.membros.filter(m=>m!==id); if(c.lider===id){ if(c.membros.length){ c.lider=c.membros[0]; c.liderNome=(r.get(c.lider)||{}).nome||'?'; } else { delete clas[nome]; } } saveClas(clas); }
   u.cla=null; r.save(id,u);
   await responder(sock,msg.key.remoteJid,msg,`Você saiu do clã *${nome}*. 👋`); return; }
  // ver
  if(!u.cla){ await responder(sock,msg.key.remoteJid,msg,`Você não tá em nenhum clã.\n\nCria um com: $clan criar <nome>\nOu entra em um com: $clan entrar <nome>\nLista todos com: $clan lista`); return; }
  const c=clas[u.cla];
  if(!c){ u.cla=null; r.save(id,u); await responder(sock,msg.key.remoteJid,msg,'Seu clã não existe mais.'); return; }
  const membros=c.membros.map(m=>{ const p=r.get(m); return `• ${p?p.nome:m} ${m===c.lider?'(líder 👑)':''}`; }).join('\n');
  await responder(sock,msg.key.remoteJid,msg,`🏰 *Clã ${u.cla}*\n\n${membros}`); } };
