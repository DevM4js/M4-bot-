// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const textos=['🏹 Voce cacou um javali na floresta!','🏹 Sua flecha acertou um veado!','🏹 Voce rastreou pegadas e cacou um coelho gordo!','🏹 Na trilha, voce cacou um animal raro!'];
module.exports={name:'cacar',aliases:['hunt'],description:'Caca e ganha moedas (espera 5 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  if(agora-(u.ultimoCacar||0)<300000){ const s=Math.ceil((300000-(agora-u.ultimoCacar))/1000); await responder(sock,msg.key.remoteJid,msg,`🏹 Voce ja cacou! Espere ${Math.ceil(s/60)} min para cacar de novo.`); return; }
  let g=10+Math.floor(Math.random()*41);
  if(u.classe==='arqueiro') g=Math.round(g*1.25);
  u.moedas+=g; u.ultimoCacar=agora; r.save(id,u); r.addXP(id,10);
  let extra='';
  if(Math.random()<0.6){ (u.inventario=u.inventario||[]).push('carne'); r.save(id,u); extra='\n🏹 Você guardou 1x carne! (serve pra $cozinhar)'; }
  await responder(sock,msg.key.remoteJid,msg,`${textos[Math.floor(Math.random()*textos.length)]}\n+${g} moedas! +10 XP\n💰 Saldo: ${u.moedas} moedas.${extra}`); } };
