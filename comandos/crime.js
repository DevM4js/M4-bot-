// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'crime',aliases:['assalto'],description:'Comete um crime: 50% ganha moedas, 50% e pego (espera 5 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  if(agora-(u.ultimoCrime||0)<300000){ const s=Math.ceil((300000-(agora-u.ultimoCrime))/1000); await responder(sock,msg.key.remoteJid,msg,`😈 Voce ja fez um crime! Espere ${Math.ceil(s/60)} min para tentar de novo.`); return; }
  u.ultimoCrime=agora;
  if(Math.random()<0.5){
    const g=20+Math.floor(Math.random()*61);
    u.moedas+=g; r.save(id,u); r.addXP(id,10);
    await responder(sock,msg.key.remoteJid,msg,`😈 Voce assaltou um banco e fugiu com *${g} moedas*! Ninguem te viu. +10 XP\n💰 Saldo: ${u.moedas} moedas.`);
  } else {
    u.moedas=Math.max(0,u.moedas-30); r.save(id,u);
    await responder(sock,msg.key.remoteJid,msg,`🚨 Voce foi pego pela policia e pagou fiança de *30 moedas*!\n💰 Saldo: ${u.moedas} moedas.`);
  } } };
