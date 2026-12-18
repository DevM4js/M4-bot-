// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const db=require('../utils/db');
module.exports={name:'antipalavra',aliases:['antipalavras'],description:'Gerencia palavras proibidas no grupo (on/off/add/del/list) — so admin',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; if(!jid.endsWith('@g.us')){ await responder(sock,jid,msg,'Use dentro de um grupo.'); return; }
  const meta=await sock.groupMetadata(jid); const sender=msg.key.participant;
  if(!await require('../utils/grupo').podeAdmin(sock,msg)){ await responder(sock,jid,msg,'So admin pode usar.'); return; }
  const all=db.read('antipalavra.json',{}); const cfg=all[jid]||{on:false,palavras:[]};
  const sub=(args[0]||'list').toLowerCase();
  if(sub==='on'){ cfg.on=true; all[jid]=cfg; db.write('antipalavra.json',all); await responder(sock,jid,msg,'✅ Anti-palavra LIGADO.'); return; }
  if(sub==='off'){ cfg.on=false; all[jid]=cfg; db.write('antipalavra.json',all); await responder(sock,jid,msg,'❌ Anti-palavra DESLIGADO.'); return; }
  if(sub==='add'){ const p=args.slice(1).join(' ').toLowerCase(); if(!p){ await responder(sock,jid,msg,'Use: $antipalavra add <palavra>'); return; } if(!cfg.palavras.includes(p)) cfg.palavras.push(p); all[jid]=cfg; db.write('antipalavra.json',all); await responder(sock,jid,msg,`✅ Palavra proibida: *${p}*`); return; }
  if(sub==='del'){ const p=args.slice(1).join(' ').toLowerCase(); cfg.palavras=cfg.palavras.filter(x=>x!==p); all[jid]=cfg; db.write('antipalavra.json',all); await responder(sock,jid,msg,`🗑️ Palavra removida: *${p}*`); return; }
  await responder(sock,jid,msg,`🚫 *Anti-palavra:* ${cfg.on?'LIGADO ✅':'DESLIGADO ❌'}\n\nPalavras proibidas: ${cfg.palavras.length?cfg.palavras.join(', '):'nenhuma'}\n\n$antipalavra on/off/add/del/list\n\nLigado, quem nao e ADM e mandar palavra proibida tem a mensagem apagada na hora (o bot precisa ser ADM pra apagar).`); } };
