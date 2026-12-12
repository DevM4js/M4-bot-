// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const textosVitoria=['🗺️ Voce explorou uma floresta antiga e achou um bau escondido!','🗺️ Na sua exploracao, voce encontrou uma mina abandonada cheia de moedas!','🗺️ Voce explorou ruinas e achou reliquias valiosas!','🗺️ Sua exploracao te levou a um oásis com tesouros!'];
const textosDerrota=['🗺️ Voce se perdeu na exploracao e voltou machucado.','🗺️ Um lobo te atacou durante a exploracao!','🗺️ Voce caiu numa armadilha enquanto explorava.'];
module.exports={name:'explorar',aliases:['explore'],description:'Explora o mundo e pode achar tesouros (ou se machucar)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  if(Math.random()<0.6){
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
