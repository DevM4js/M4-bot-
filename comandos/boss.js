// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'boss',aliases:['chefe'],description:'Luta contra o chefe da masmorra (espera 30 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  if(agora-(u.ultimoBoss||0)<1800000){ const s=Math.ceil((1800000-(agora-u.ultimoBoss))/1000); await responder(sock,msg.key.remoteJid,msg,`👹 O chefe ainda esta se recuperando! Volte em ${Math.ceil(s/60)} min.`); return; }
  u.ultimoBoss=agora;
  if(Math.random()<0.5){
    const g=30+Math.floor(Math.random()*71);
    u.moedas+=g; r.save(id,u); r.addXP(id,20);
    await responder(sock,msg.key.remoteJid,msg,`👹 *VOCE DERROTOU O CHEFE!* ⚔️\n\nO rei esqueleto caiu! Voce saqueou o tesouro dele.\n+${g} moedas! +20 XP\n💰 Saldo: ${u.moedas} moedas.`);
  } else {
    const dano=10+Math.floor(Math.random()*21);
    u.vida-=dano;
    if(u.vida<=0){ u.vida=100; r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`👹 O chefe te esmagou! 💔 Voce desmaiou de tanto apanhar! Acordou no hospital com a vida restaurada (100).`); return; }
    r.save(id,u);
    await responder(sock,msg.key.remoteJid,msg,`👹 O chefe te derrotou dessa vez! -${dano} de vida. Vida atual: ${u.vida}\nTreine com $treinar e volte mais forte!`);
  } } };
