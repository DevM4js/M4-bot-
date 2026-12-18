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
module.exports={name:'nadar',aliases:['mergulhar'],description:'Nada no lago do reino: pode achar pérolas e tesouros',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'nadar',8*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🏊 *NADAR*\n'+SEP+'\nVocê ainda tá molhado do último mergulho ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  if((u.energia||0)<10){ await responder(sock,jid,msg,'😴 Sem energia pra nadar ('+(u.energia||0)+'/100).'); return; }
  cdMarca(u,'nadar'); u.energia-=10;
  const sorte=Math.random(); let texto='';
  if(sorte<0.15){ const v=80+Math.floor(Math.random()*121); const res=r.creditar(u,v); reg(u,'🏊 Pérola no lago: +'+fmt(res.creditado)); texto='🦪 *PÉROLA RARA!* Você mergulhou fundo e achou uma pérola que vale *'+fmt(res.creditado)+' moedas*!'; }
  else if(sorte<0.5){ const v=15+Math.floor(Math.random()*36); const res=r.creditar(u,v); reg(u,'🏊 Moedas no lago: +'+fmt(res.creditado)); texto='🪙 Você achou *'+fmt(res.creditado)+' moedas* perdidas no fundo do lago!'; }
  else if(sorte<0.6){ const dano=4+Math.floor(Math.random()*9); u.vida=Math.max(1,u.vida-dano); texto='🪼 Uma água-viva te queimou! -'+dano+' HP (HP: '+u.vida+'/'+r.vidaMax(u)+')'; }
  else { u.vida=Math.min(r.vidaMax(u),u.vida+10); texto='🌊 Mergulho relaxante! A água gelada recuperou +10 HP (HP: '+u.vida+'/'+r.vidaMax(u)+')'; }
  r.save(id,u); r.addXP(id,6);
  await responder(sock,jid,msg,'🏊 *MERGULHO NO LAGO*\n'+SEP+'\n'+texto+'\n⚡ Energia: '+u.energia+'/100 • ✨ +6 XP'); } };
