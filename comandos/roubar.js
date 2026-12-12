// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'roubar',aliases:['steal'],description:'Tenta roubar moedas',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; } const alvo=(msg.message?.extendedTextMessage?.contextInfo?.mentionedJid||[])[0]; if(!alvo){ await responder(sock,msg.key.remoteJid,msg,'Use: $roubar @pessoa'); return; } const v=r.get(alvo); if(!v||v.moedas<10){ await responder(sock,msg.key.remoteJid,msg,'Essa pessoa nao tem moedas para roubar.'); return; } if(Math.random()<0.5){ let q=10+Math.floor(Math.random()*20); if(u.classe==='ladino') q=Math.round(q*1.25); u.moedas+=q; v.moedas-=q; r.save(id,u); r.save(alvo,v); await responder(sock,msg.key.remoteJid,msg,`😈 Voce roubou *${q}* moedas!`); } else { u.moedas=Math.max(0,u.moedas-10); r.save(id,u); await responder(sock,msg.key.remoteJid,msg,'🚨 Voce foi pego e perdeu 10 moedas!'); } } };
