// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const textos=['🌿 Voce coletou ervas raras na floresta!','🌿 Voce achou cogumelos valiosos!','🌿 Voce coletou frutas e vendeu na feira!','🌿 Na mata, voce encontrou plantas medicinais raras!'];
module.exports={name:'coletar',aliases:['collect'],description:'Coleta recursos e ganha moedas (espera 5 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  if(agora-(u.ultimoColetar||0)<300000){ const s=Math.ceil((300000-(agora-u.ultimoColetar))/1000); await responder(sock,msg.key.remoteJid,msg,`🌿 Voce ja coletou! Espere ${Math.ceil(s/60)} min para coletar de novo.`); return; }
  const g=10+Math.floor(Math.random()*41);
  u.moedas+=g; u.ultimoColetar=agora; r.save(id,u); r.addXP(id,10);
  let extra='';
  const sorte=Math.random();
  if(sorte<0.4){ (u.inventario=u.inventario||[]).push('fruta'); r.save(id,u); extra='\n🌿 Você guardou 1x fruta! (serve pra $cozinhar e $craftar)'; }
  else if(sorte<0.8){ (u.inventario=u.inventario||[]).push('erva'); r.save(id,u); extra='\n🌿 Você guardou 1x erva! (serve pra $cozinhar e $craftar)'; }
  await responder(sock,msg.key.remoteJid,msg,`${textos[Math.floor(Math.random()*textos.length)]}\n+${g} moedas! +10 XP\n💰 Saldo: ${u.moedas} moedas.${extra}`); } };
