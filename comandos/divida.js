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
function dividaAtual(u){ if(!u.divida) return 0; const dias=Math.floor((Date.now()-u.divida.desde)/86400000); const extras=Math.max(0,dias-3); return Math.ceil(u.divida.valor*Math.pow(1.02,extras)); }
module.exports={name:'divida',aliases:['dividas'],description:'Mostra sua dívida do empréstimo e quanto falta pra quitar',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  if(!u.divida){ await responder(sock,jid,msg,'✅ *SEM DÍVIDA!*\n'+SEP+'\nVocê não deve nada pra ninguém 🎉\nPrecisou de grana? $emprestimo <valor>'); return; }
  const dias=Math.floor((Date.now()-u.divida.desde)/86400000);
  await responder(sock,jid,msg,'💳 *SUA DÍVIDA*\n'+SEP+'\n💰 Valor pra quitar: *'+fmt(dividaAtual(u))+' moedas*\n📆 Pegou há '+dias+' dia(s)'+(dias>3?'\n⚠️ Passou de 3 dias: tá crescendo 2% ao dia!':'\n✅ Sem juros extras até o 3º dia.')+'\n👛 Carteira: '+fmt(u.moedas)+' moedas\n\nQuita com $pagar tudo ou $pagar <valor>'); } };
