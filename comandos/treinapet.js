// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const vida = require('../utils/vida');
const r = require('../utils/rpg');
const SEP = '━━━━━━━━━━━━━━━';
function fmt(n){ return Number(n||0).toLocaleString('pt-BR'); }
function tempoTxt(ms){ const s=Math.ceil(ms/1000); const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),ss=s%60;
 if(d>0) return d+'d '+h+'h'; if(h>0) return h+'h '+m+'min'; if(m>0) return m+'min '+ss+'s'; return ss+'s'; }
async function semConta(sock,msg){ await responder(sock,msg.key.remoteJid,msg,'⚔️ *SEM CONTA AINDA*\n'+SEP+'\nCria sua conta do RPG primeiro com *$criarconta* e volta aqui! 😄'); }
function cdFalta(u,chave,ms){ if(!u.cooldowns||typeof u.cooldowns!=='object') u.cooldowns={}; const falta=ms-(Date.now()-(u.cooldowns[chave]||0)); return falta>0?falta:0; }
function cdMarca(u,chave){ if(!u.cooldowns||typeof u.cooldowns!=='object') u.cooldowns={}; u.cooldowns[chave]=Date.now(); }
function reg(u,txt){ if(!Array.isArray(u.extrato)) u.extrato=[]; u.extrato.unshift({data:new Date().toLocaleDateString('pt-BR'),txt:txt}); u.extrato=u.extrato.slice(0,30); }
function pegarPet(u,args){ const pets=u.pets||[]; const n=parseInt(args[0])||1; return pets[n-1]?{p:pets[n-1],n:n}:null; }
async function semPet(sock,msg){ await responder(sock,msg.key.remoteJid,msg,'🐾 *SEM PET*\n'+SEP+'\nVocê não tem esse pet 😅 Vê os seus com $pets ou adota com $adotar <tipo> [nome].'); }
module.exports={name:'treinapet',aliases:['treinarpet'],description:'Treina seu pet pra subir de nível: $treinapet <numero> (gasta 15 de energia)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const achado=pegarPet(u,args); if(!achado) return semPet(sock,msg);
  const falta=cdFalta(u,'treinapet',20*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🏋️ *TREINO DO PET*\n'+SEP+'\nEle precisa descansar do treino ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  if((u.energia||0)<15){ await responder(sock,jid,msg,'😴 Você tá sem energia ('+(u.energia||0)+'/100) pra treinar o pet.'); return; }
  const p=achado.p; u.energia-=15; cdMarca(u,'treinapet');
  p.nivel=p.nivel||1; p.xp=(p.xp||0)+20+Math.floor(Math.random()*21); p.fome=Math.min(100,(p.fome||50)+15);
  let subiu=false; while(p.xp>=p.nivel*100){ p.xp-=p.nivel*100; p.nivel++; subiu=true; }
  r.save(id,u); r.addXP(id,5);
  await responder(sock,jid,msg,'🏋️ *TREINO FEITO!*\n'+SEP+'\n🐾 *'+p.nome+'* treinou pesado!\n⭐ Nível do pet: *'+p.nivel+'*'+(subiu?' 🎉 SUBIU DE NÍVEL!':'')+' • XP: '+p.xp+'/'+(p.nivel*100)+'\n🍖 Fome: '+p.fome+'/100 • ⚡ Sua energia: '+u.energia+'/100'); } };
