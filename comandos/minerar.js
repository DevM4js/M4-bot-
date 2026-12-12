// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const textos=['⛏️ Voce minerou fundo e achou pedras preciosas!','⛏️ Sua picareta bateu numa veia de ouro!','⛏️ Voce cavou uma caverna e encontrou um tesouro escondido!','⛏️ Depois de muito esforco, voce achou diamantes brutos!'];
module.exports={name:'minerar',aliases:['mine'],description:'Minera e ganha moedas (espera 5 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  if(agora-(u.ultimoMinerar||0)<300000){ const s=Math.ceil((300000-(agora-u.ultimoMinerar))/1000); await responder(sock,msg.key.remoteJid,msg,`⛏️ Voce ja minerou! Espere ${Math.ceil(s/60)} min para minerar de novo.`); return; }
  const g=10+Math.floor(Math.random()*41);
  u.moedas+=g; u.ultimoMinerar=agora; r.save(id,u); r.addXP(id,10); r.marcarMissao(id,'minerar');
  let extra='';
  if(Math.random()<0.4){ (u.inventario=u.inventario||[]).push('ferro'); r.save(id,u); extra='\n⛏️ Você achou 1x ferro! (serve pra $craftar)'; }
  await responder(sock,msg.key.remoteJid,msg,`${textos[Math.floor(Math.random()*textos.length)]}\n+${g} moedas! +10 XP\n💰 Saldo: ${u.moedas} moedas.${extra}`); } };
