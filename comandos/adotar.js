// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
const TIPOS={cachorro:'🐶',gato:'🐱',lobo:'🐺',dragao:'🐉',fenix:'🔥'};
module.exports={name:'adotar',aliases:['adopt'],description:'Adota um pet por 100 moedas: $adotar <tipo> [nome]',
 async run(sock,msg,args){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const tipo=(args[0]||'').toLowerCase();
  if(!TIPOS[tipo]){ await responder(sock,msg.key.remoteJid,msg,'Use: $adotar <cachorro|gato|lobo|dragao|fenix> [nome]\nCusta 100 moedas.\nEx: $adotar cachorro Rex'); return; }
  if(u.moedas<100){ await responder(sock,msg.key.remoteJid,msg,`Voce precisa de 100 moedas para adotar. Voce tem ${u.moedas}.`); return; }
  if(!u.pets) u.pets=[];
  const nome=args.slice(1).join(' ')||(tipo.charAt(0).toUpperCase()+tipo.slice(1)+' '+(u.pets.length+1));
  u.moedas-=100; u.pets.push({tipo, nome, fome:50}); r.save(id,u);
  await responder(sock,msg.key.remoteJid,msg,`${TIPOS[tipo]} Voce adotou *${nome}* (${tipo}) por 100 moedas!\nCuide bem dele: $alimentar ${u.pets.length}\n💰 Saldo: ${u.moedas} moedas.`); } };
