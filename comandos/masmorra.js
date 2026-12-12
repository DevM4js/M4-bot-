// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const textosVitoria=['🏰 Voce limpou a masmorra e achou o tesouro do chefe!','🏰 Voce derrotou os esqueletos da masmorra e saqueou o bau!','🏰 No fundo da masmorra, voce achou ouro e gemas!'];
const textosDerrota=['🏰 As armadilhas da masmorra te machucaram feio.','🏰 Um goblin te emboscou dentro da masmorra!','🏰 Voce fugiu da masmorra todo machucado.'];
module.exports={name:'masmorra',aliases:['dungeon'],description:'Entra numa masmorra perigosa: tesouro ou dano',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(Math.random()<0.55){
    const g=30+Math.floor(Math.random()*71);
    u.moedas+=g; r.save(id,u); r.addXP(id,20);
    await responder(sock,msg.key.remoteJid,msg,`${textosVitoria[Math.floor(Math.random()*textosVitoria.length)]}\n+${g} moedas! +20 XP\n💰 Saldo: ${u.moedas} moedas.`);
  } else {
    const dano=10+Math.floor(Math.random()*21);
    u.vida-=dano;
    if(u.vida<=0){ u.vida=100; r.save(id,u); await responder(sock,msg.key.remoteJid,msg,`${textosDerrota[Math.floor(Math.random()*textosDerrota.length)]}\n💔 Voce desmaiou de tanto apanhar! Acordou no hospital com a vida restaurada (100).`); return; }
    r.save(id,u);
    await responder(sock,msg.key.remoteJid,msg,`${textosDerrota[Math.floor(Math.random()*textosDerrota.length)]}\n-${dano} de vida. Vida atual: ${u.vida}`);
  } } };
