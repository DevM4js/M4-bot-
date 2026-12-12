// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r=require('../utils/rpg');
// Crafting com materiais do inventario: ferro vem de $minerar,
// erva e fruta de $coletar.
const RECEITAS={espada:{materiais:{ferro:2},txt:'⚔️ Você forjou uma espada novinha!'},escudo:{materiais:{ferro:2},txt:'🛡️ Você forjou um escudo resistente!'},pocao:{materiais:{erva:1,fruta:1},txt:'🧪 Você preparou uma poção!'},armadura:{materiais:{ferro:3},txt:'🥋 Você forjou uma armadura completa!'}};
module.exports={name:'craftar',aliases:['craft','forjar'],description:'Cria um item com materiais do inventario',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  const item=(args[0]||'').toLowerCase();
  if(!item||!RECEITAS[item]){ await responder(sock,msg.key.remoteJid,msg,`⚒️ *CRAFTING*\n\n${Object.entries(RECEITAS).map(([k,v])=>`• ${k} — ${Object.entries(v.materiais).map(([m,q])=>`${q}x ${m}`).join(' + ')}`).join('\n')}\n\nUse: $craftar <item>\nEx: $craftar espada\n\nFerro vem de $minerar, erva e fruta de $coletar.`); return; }
  const inv=u.inventario||[];
  const falta=Object.entries(RECEITAS[item].materiais).filter(([m,q])=>inv.filter(x=>x===m).length<q);
  if(falta.length){ await responder(sock,msg.key.remoteJid,msg,`Falta material pra forjar ${item} 😅\nVocê precisa de: ${Object.entries(RECEITAS[item].materiais).map(([m,q])=>`${q}x ${m}`).join(', ')}\nFerro vem de $minerar, erva e fruta de $coletar.`); return; }
  for(const [m,q] of Object.entries(RECEITAS[item].materiais)){ for(let i=0;i<q;i++) inv.splice(inv.indexOf(m),1); }
  inv.push(item); u.inventario=inv; r.save(id,u); r.addXP(id,10);
  await responder(sock,msg.key.remoteJid,msg,`${RECEITAS[item].txt}\n\n+10 XP\n🎒 Inventário: ${inv.join(', ')||'vazio'}`); } };
