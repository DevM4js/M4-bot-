// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const textos=['🎣 Voce pescou um peixe enorme no rio!','🎣 Sua isca atraiu um peixe dourado raro!','🎣 Voce pescou varios peixes e vendeu no mercado!','🎣 Depois de esperar, o peixe mordeu a isca!'];
module.exports={name:'pescar',aliases:['fish'],description:'Pesca e ganha moedas (espera 5 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  if(agora-(u.ultimoPescar||0)<300000){ const s=Math.ceil((300000-(agora-u.ultimoPescar))/1000); await responder(sock,msg.key.remoteJid,msg,`🎣 Voce ja pescou! Espere ${Math.ceil(s/60)} min para pescar de novo.`); return; }
  const g=10+Math.floor(Math.random()*41);
  u.moedas+=g; u.ultimoPescar=agora; r.save(id,u); r.addXP(id,10);
  let extra='';
  if(Math.random()<0.6){ (u.inventario=u.inventario||[]).push('peixe'); r.save(id,u); extra='\n🎣 Você guardou 1x peixe! (serve pra $cozinhar)'; }
  await responder(sock,msg.key.remoteJid,msg,`${textos[Math.floor(Math.random()*textos.length)]}\n+${g} moedas! +10 XP\n💰 Saldo: ${u.moedas} moedas.${extra}`); } };
