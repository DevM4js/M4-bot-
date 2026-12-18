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
module.exports={name:'banhopet',aliases:['banharpet'],description:'Dá banho no seu pet: $banhopet <numero> (15 moedas, +felicidade)',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const achado=pegarPet(u,args); if(!achado) return semPet(sock,msg);
  if(u.moedas<15){ await responder(sock,jid,msg,'🛁 O banho custa *15 moedas* e você tem só '+fmt(u.moedas)+'.'); return; }
  const p=achado.p; u.moedas-=15;
  p.felicidade=Math.min(100,(p.felicidade||50)+25); p.limpeza=100; reg(u,'🛁 Banho do pet '+p.nome+': -15'); r.save(id,u);
  await responder(sock,jid,msg,'🛁 *BANHO TOMADO!*\n'+SEP+'\n🐾 *'+p.nome+'* ('+p.tipo+') tá cheiroso e feliz!\n😊 Felicidade: *'+p.felicidade+'/100* • 🧼 Limpeza: *100/100*\n👛 Carteira: '+fmt(u.moedas)+' moedas'); } };
