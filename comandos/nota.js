// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
function minhas(id){ const all=db.read('notas.json',{}); return all[id]||[]; }
function salvar(id,list){ const all=db.read('notas.json',{}); all[id]=list; db.write('notas.json',all); }
module.exports={name:'nota',aliases:['notas','anotar'],description:'Suas notas pessoais (add/list/ver/del/buscar)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const id=msg.key.participant||jid; const sub=(args[0]||'').toLowerCase();
  const list=minhas(id);
  if(sub==='add'){ const t=args.slice(1).join(' '); if(!t){ await responder(sock,jid,msg,'Use: $nota add <texto>'); return; } list.push({id:list.length+1,texto:t,data:new Date().toLocaleDateString('pt-BR')}); salvar(id,list); await responder(sock,jid,msg,`📝 Nota ${list.length} salva!`); return; }
  if(sub==='del'){ const n=parseInt(args[1]); const i=list.findIndex(x=>x.id===n); if(i<0){ await responder(sock,jid,msg,'Nota nao encontrada. Veja suas notas com $notas'); return; } list.splice(i,1); salvar(id,list); await responder(sock,jid,msg,'🗑️ Nota apagada.'); return; }
  if(sub==='ver'){ const n=parseInt(args[1]); const x=list.find(v=>v.id===n); if(!x){ await responder(sock,jid,msg,'Nota nao encontrada.'); return; } await responder(sock,jid,msg,`📝 *Nota ${x.id}* (${x.data})\n\n${x.texto}`); return; }
  if(sub==='buscar'){ const termo=args.slice(1).join(' ').toLowerCase(); const ach=list.filter(x=>x.texto.toLowerCase().includes(termo)); if(!ach.length){ await responder(sock,jid,msg,'Nenhuma nota com esse termo.'); return; } await responder(sock,jid,msg,'🔍 *Notas encontradas:*\n\n'+ach.map(x=>`${x.id}. ${x.texto}`).join('\n')); return; }
  if(!list.length){ await responder(sock,jid,msg,'📝 Voce nao tem notas.\nUse: $nota add <texto>'); return; }
  await responder(sock,jid,msg,'📝 *Suas notas:*\n\n'+list.map(x=>`${x.id}. ${x.texto} (${x.data})`).join('\n')+'\n\n$nota ver <id> | $nota del <id> | $nota buscar <termo>'); } };
