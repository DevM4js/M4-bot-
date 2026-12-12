// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'pets',aliases:['pet'],description:'Lista seus pets: $pets',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const pets=u.pets||[];
  if(!pets.length){ await responder(sock,msg.key.remoteJid,msg,'🐾 Voce nao tem pets ainda.\nUse: $adotar <cachorro|gato|lobo|dragao|fenix> [nome]\nCusta 100 moedas cada.'); return; }
  const linhas=pets.map((p,i)=>`${i+1}. ${p.nome} (${p.tipo}) — fome: ${p.fome}/100`);
  await responder(sock,msg.key.remoteJid,msg,`🐾 *SEUS PETS*\n\n${linhas.join('\n')}\n\nAlimente com: $alimentar <numero> (10 moedas)\nAdote outro com: $adotar <tipo> [nome]`); } };
