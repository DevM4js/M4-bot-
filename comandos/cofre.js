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
module.exports={name:'cofre',aliases:['guardarcofre'],description:'Cofre trancado: guarda moedas por 24h e rende 5%: $cofre guardar <valor> | retirar',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const sub=(args[0]||'').toLowerCase();
  const c=u.cofreTrancado;
  if(sub==='guardar'){ const valor=parseInt(args[1]);
   if(c){ await responder(sock,jid,msg,'🔐 Você já tem *'+fmt(c.valor)+' moedas* trancadas no cofre. Retira primeiro com $cofre retirar.'); return; }
   if(!valor||valor<50){ await responder(sock,jid,msg,'🔐 *COFRE TRANCADO*\n'+SEP+'\nUse: $cofre guardar <valor> (mínimo 50)\nFica trancado 24h e rende *5%* ao retirar!'); return; }
   if(valor>u.moedas){ await responder(sock,jid,msg,'💸 Você tem só '+fmt(u.moedas)+' moedas na carteira.'); return; }
   u.moedas-=valor; u.cofreTrancado={valor:valor,desde:Date.now()}; reg(u,'🔐 Cofre: guardou '+fmt(valor)); r.save(id,u);
   await responder(sock,jid,msg,'🔐 *COFRE TRANCADO!*\n'+SEP+'\nGuardou *'+fmt(valor)+' moedas* por 24h.\nAo retirar rende 5%: volta *'+fmt(Math.floor(valor*1.05))+' moedas* 💰\n👛 Carteira: '+fmt(u.moedas)); return; }
  if(sub==='retirar'){ if(!c){ await responder(sock,jid,msg,'🔐 Seu cofre tá vazio. Guarda com $cofre guardar <valor>.'); return; }
   const falta=24*3600*1000-(Date.now()-c.desde);
   if(falta>0){ await responder(sock,jid,msg,'🔐 *COFRE AINDA TRANCADO*\n'+SEP+'\n⏳ Aguarde *'+tempoTxt(falta)+'* pra abrir e pegar o rendimento de 5%.'); return; }
   const total=Math.floor(c.valor*1.05); const res=r.creditar(u,total); delete u.cofreTrancado; reg(u,'🔐 Cofre: retirou '+fmt(res.creditado)); r.save(id,u);
   await responder(sock,jid,msg,'🔓 *COFRE ABERTO!*\n'+SEP+'\nVocê guardou '+fmt(c.valor)+' e retirou *'+fmt(res.creditado)+' moedas* (+5% de rendimento) 🎉\n👛 Carteira: *'+fmt(u.moedas)+' moedas*'+r.avisoTeto(res)); return; }
  await responder(sock,jid,msg,'🔐 *SEU COFRE*\n'+SEP+'\n'+(c?'💰 Trancado: *'+fmt(c.valor)+' moedas*\n⏳ Abre em: *'+tempoTxt(Math.max(0,24*3600*1000-(Date.now()-c.desde)))+'*\nRetirar: $cofre retirar':'Vazio por enquanto.\nGuardar (rende 5% em 24h): $cofre guardar <valor>')); } };
