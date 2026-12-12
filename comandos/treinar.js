// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida=require('../utils/vida');
const r=require('../utils/rpg');
module.exports={name:'treinar',aliases:['treino'],description:'Treina e ganha 15 XP, custa 10 de energia (espera 2 min)',
 async run(sock,msg){ const id=msg.key.participant||msg.key.remoteJid; const u=r.get(id); if(!u){ await responder(sock,msg.key.remoteJid,msg,vida.sorteia(['Cria sua conta primeiro com $criarconta ⚔️','Opa, você ainda não tem conta! Cria com $criarconta 😄'])); return; }
  const agora=Date.now();
  // Energia regenera 1 por minuto (max 100), para ninguem ficar travado.
  if(u.ultimoRegen){ const ganho=Math.floor((agora-u.ultimoRegen)/60000); if(ganho>0) u.energia=Math.min(100,(u.energia||0)+ganho); }
  u.ultimoRegen=agora;
  if(agora-(u.ultimoTreino||0)<120000){ const s=Math.ceil((120000-(agora-u.ultimoTreino))/1000); await responder(sock,msg.key.remoteJid,msg,`💪 Voce ja treinou! Descanse ${s}s para treinar de novo.`); return; }
  if((u.energia||0)<10){ await responder(sock,msg.key.remoteJid,msg,`😮‍💨 Voce esta cansado demais! Energia: ${u.energia}/100.\nDescanse um pouco: a energia regenera 1 por minuto.`); return; }
  u.energia-=10; u.ultimoTreino=agora; r.save(id,u); const xp=u.classe==='mago'?22:15; r.addXP(id,xp);
  await responder(sock,msg.key.remoteJid,msg,`💪 Voce treinou pesado! +${xp} XP${u.classe==='mago'?' (bônus de mago 🧙)':''}\n⚡ Energia: ${u.energia}/100\nLevel: ${u.level} | XP: ${u.xp}/${u.level*100}`); } };
