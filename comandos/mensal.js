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
module.exports={name:'mensal',aliases:['monthly'],description:'Recompensa mensal do RPG (1x por mês, prêmio grande)',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'mensal',30*24*3600*1000);
  if(falta>0){ await responder(sock,jid,msg,'🗓️ *RECOMPENSA MENSAL*\n'+SEP+'\nA desse mês já foi! ⏳ Aguarde *'+tempoTxt(falta)+'* pro próximo mês.'); return; }
  const valor=2500+(u.level||1)*100+Math.floor(Math.random()*1001);
  const res=r.creditar(u,valor); cdMarca(u,'mensal'); reg(u,'🗓️ Mensal: +'+fmt(res.creditado)+' moedas'); r.save(id,u); r.addXP(id,100);
  await responder(sock,jid,msg,'🗓️ *RECOMPENSA MENSAL!* 🏆\n'+SEP+'\n💰 +*'+fmt(res.creditado)+' moedas* • ✨ +100 XP\n👛 Carteira: *'+fmt(r.get(id).moedas)+' moedas*'+r.avisoTeto(res)+'\n\nPróxima só daqui a 30 dias, aproveita!'); } };
