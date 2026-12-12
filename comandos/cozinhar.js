// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const r=require('../utils/rpg');
// Cozinha com itens do inventario: peixe/carne (+30 vida), fruta (+15),
// erva (+10 vida e +10 XP). Peixe vem de $pescar, carne de $cacar,
// fruta e erva de $coletar. Cozinheiro ganha +10 de vida extra.
const RECEITAS={peixe:{vida:30,txt:'🐟 Você cozinhou um peixe grelhado delicioso!'},carne:{vida:30,txt:'🍖 Você assou uma carne suculenta!'},fruta:{vida:15,txt:'🍎 Você fez uma salada de frutas!'},erva:{vida:10,txt:'🌿 Você fez um chá medicinal!'}};
module.exports={name:'cozinhar',aliases:['cook'],description:'Cozinha com itens do inventario e recupera vida',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,'Cria sua conta primeiro com $criarconta ⚔️'); return; }
  if((u.vida||0)>=100){ await responder(sock,msg.key.remoteJid,msg,'Sua vida já tá cheia! ❤️ (100/100)\nVai gastar energia com $treinar ou $masmorra.'); return; }
  const inv=u.inventario||[];
  const item=(args[0]||'').toLowerCase()||Object.keys(RECEITAS).find(k=>inv.includes(k));
  if(!item||!RECEITAS[item]){ await responder(sock,msg.key.remoteJid,msg,'O que você quer cozinhar? 🍳\nUse: $cozinhar <peixe|carne|fruta|erva>\n\nPeixe vem de $pescar, carne de $cacar, fruta e erva de $coletar.'); return; }
  const idx=inv.indexOf(item);
  if(idx<0){ await responder(sock,msg.key.remoteJid,msg,`Você não tem ${item} no inventário 😅\nPega com $${item==='peixe'?'pescar':item==='carne'?'cacar':'coletar'} primeiro!`); return; }
  inv.splice(idx,1); u.inventario=inv;
  let vida=RECEITAS[item].vida;
  if(u.emprego==='cozinheiro') vida+=10;
  u.vida=Math.min(100,(u.vida||0)+vida); r.save(id,u);
  if(item==='erva') r.addXP(id,10);
  await responder(sock,msg.key.remoteJid,msg,`${RECEITAS[item].txt}\n\n❤️ +${vida} de vida! Agora: ${u.vida}/100${item==='erva'?'\n+10 XP':''}`); } };
