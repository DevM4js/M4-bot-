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
module.exports={name:'bonusdiario',aliases:['bonus'],description:'Bônus diário que cresce com sua sequência de dias jogando',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const hoje=new Date().toDateString();
  if(u.ultimoBonusDiario===hoje){ await responder(sock,jid,msg,'🔥 *BÔNUS DIÁRIO*\n'+SEP+'\nVocê já pegou o de hoje! Volta amanhã pra manter a sequência de *'+((u.streak&&u.streak.dias)||0)+' dia(s)* 🔥'); return; }
  r.registrarStreak(u);
  const dias=(u.streak&&u.streak.dias)||1;
  const valor=Math.min(300,50+dias*10)+Math.floor(Math.random()*31);
  const res=r.creditar(u,valor); u.ultimoBonusDiario=hoje; reg(u,'🔥 Bônus diário ('+dias+'d): +'+fmt(res.creditado)); r.save(id,u); r.addXP(id,10);
  await responder(sock,jid,msg,'🔥 *BÔNUS DIÁRIO!*\n'+SEP+'\n📆 Sequência: *'+dias+' dia(s)* seguidos\n💰 +*'+fmt(res.creditado)+' moedas* • ✨ +10 XP\n👛 Carteira: *'+fmt(r.get(id).moedas)+' moedas*'+r.avisoTeto(res)+'\n\nQuanto maior a sequência, maior o bônus (até 300)!'); } };
