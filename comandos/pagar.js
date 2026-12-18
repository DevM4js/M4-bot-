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
module.exports={name:'pagar',aliases:['quitar'],description:'Paga sua dívida do empréstimo: $pagar <valor|tudo>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  if(!u.divida){ await responder(sock,jid,msg,'✅ Você não tem dívida nenhuma pra pagar 🎉'); return; }
  const dias=Math.floor((Date.now()-u.divida.desde)/86400000);
  const total=Math.ceil(u.divida.valor*Math.pow(1.02,Math.max(0,dias-3)));
  const arg=(args[0]||'').toLowerCase();
  const valor=(arg==='tudo'||arg==='all')?Math.min(total,u.moedas):parseInt(args[0]);
  if(!valor||valor<=0){ await responder(sock,jid,msg,'💳 Use: $pagar <valor> ou $pagar tudo\nSua dívida: *'+fmt(total)+' moedas* • Carteira: '+fmt(u.moedas)); return; }
  if(valor>u.moedas){ await responder(sock,jid,msg,'💸 Você tem só '+fmt(u.moedas)+' moedas na carteira. Saca da conta com $sacar ou trabalha!'); return; }
  const pago=Math.min(valor,total); u.moedas-=pago;
  if(pago>=total){ delete u.divida; reg(u,'💳 Dívida quitada: -'+fmt(pago)); r.save(id,u); r.addXP(id,15);
   await responder(sock,jid,msg,'🎉 *DÍVIDA QUITADA!*\n'+SEP+'\nPagou *'+fmt(pago)+' moedas* e tá livre! ✨ +15 XP\n👛 Carteira: *'+fmt(u.moedas)+' moedas*'); return; }
  u.divida={valor:total-pago,desde:Date.now()}; reg(u,'💳 Pagou parte da dívida: -'+fmt(pago)); r.save(id,u);
  await responder(sock,jid,msg,'💳 *PAGAMENTO FEITO*\n'+SEP+'\nPagou *'+fmt(pago)+' moedas* • Ainda deve: *'+fmt(total-pago)+' moedas*\n👛 Carteira: '+fmt(u.moedas)+' moedas'); } };
