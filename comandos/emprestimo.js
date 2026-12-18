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
module.exports={name:'emprestimo',aliases:['emprestar'],description:'Pega empréstimo do banco do RPG (juros de 20%): $emprestimo <valor>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const limite=Math.min(5000,200+(u.level||1)*100);
  if(u.divida){ await responder(sock,jid,msg,'🏦 *EMPRÉSTIMO*\n'+SEP+'\nVocê já tem uma dívida de *'+fmt(u.divida.valor)+' moedas*. Quita com $pagar antes de pegar outro!'); return; }
  const valor=parseInt(args[0]);
  if(!valor||valor<50){ await responder(sock,jid,msg,'🏦 *EMPRÉSTIMO DO M4*\n'+SEP+'\nUse: $emprestimo <valor> (de 50 até *'+fmt(limite)+'*, pelo seu nível)\n⚠️ Juros de 20%: pegou 100, deve 120. Paga com $pagar.'); return; }
  if(valor>limite){ await responder(sock,jid,msg,'🏦 Seu limite é *'+fmt(limite)+' moedas* (sobe com seu nível). Pede um valor menor!'); return; }
  const res=r.creditar(u,valor);
  if(res.creditado<=0){ await responder(sock,jid,msg,'🏦 Seu saldo já tá no teto, o empréstimo não coube 😅'); return; }
  u.divida={valor:Math.ceil(res.creditado*1.2),desde:Date.now()}; reg(u,'🏦 Empréstimo: +'+fmt(res.creditado)+' (deve '+fmt(u.divida.valor)+')'); r.save(id,u);
  await responder(sock,jid,msg,'🏦 *EMPRÉSTIMO APROVADO!* 💸\n'+SEP+'\n💰 Caiu na carteira: *'+fmt(res.creditado)+' moedas*\n💳 Você deve: *'+fmt(u.divida.valor)+' moedas* (20% de juros)\n👛 Carteira: *'+fmt(u.moedas)+' moedas*\n\nPaga quando puder com $pagar — depois de 3 dias a dívida cresce 2% ao dia!'); } };
