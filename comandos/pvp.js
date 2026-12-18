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
const prem=require('../utils/premium');
module.exports={name:'pvp',aliases:['desafiopvp'],description:'PvP valendo 50 moedas, vence quem tem mais poder: $pvp @pessoa',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u:eu}=r.resolverConta(msg,sock); if(!eu) return semConta(sock,msg);
  const m=(msg.message&&msg.message.extendedTextMessage&&msg.message.extendedTextMessage.contextInfo&&msg.message.extendedTextMessage.contextInfo.mentionedJid)||[];
  if(!m.length){ await responder(sock,jid,msg,'⚔️ *PVP*\n'+SEP+'\nUse: $pvp @pessoa\nVale *50 moedas*: vence quem tiver mais poder (equipamento + nível + sorte)!'); return; }
  if(m[0].split('@')[0].replace(/[^0-9]/g,'')===id.split('@')[0].replace(/[^0-9]/g,'')){ await responder(sock,jid,msg,'😅 PvP consigo mesmo não vale!'); return; }
  const falta=cdFalta(eu,'pvp',5*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'⚔️ *PVP*\n'+SEP+'\nRespira entre uma luta e outra ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  const {id:idOutro,u:outro}=r.contaDeIds(await prem.idsDaPessoa(sock,jid,m[0]));
  if(!outro){ await responder(sock,jid,msg,'⚔️ Essa pessoa ainda não tem conta. Ela precisa criar com $criarconta.'); return; }
  if(eu.moedas<50||outro.moedas<50){ await responder(sock,jid,msg,'💸 Os dois precisam de pelo menos *50 moedas* na carteira pro PvP.'); return; }
  cdMarca(eu,'pvp');
  const meuPoder=r.poderTotal(eu)+Math.floor(Math.random()*31);
  const poderDele=r.poderTotal(outro)+Math.floor(Math.random()*31);
  if(meuPoder>=poderDele){ outro.moedas-=50; const res=r.creditar(eu,50); eu.vitorias=(eu.vitorias||0)+1; outro.derrotas=(outro.derrotas||0)+1;
   reg(eu,'⚔️ PvP: venceu +'+fmt(res.creditado)); r.save(id,eu); r.save(idOutro,outro); r.addXP(id,15);
   await responder(sock,jid,msg,'⚔️ *PVP — VOCÊ VENCEU!* 🏆\n'+SEP+'\nSeu poder: *'+meuPoder+'* vs *'+poderDele+'* de @'+m[0].split('@')[0]+'\n💰 +*'+fmt(res.creditado)+' moedas* • ✨ +15 XP\n👛 Carteira: '+fmt(eu.moedas)+' moedas'); return; }
  eu.moedas-=50; r.creditar(outro,50); eu.derrotas=(eu.derrotas||0)+1; outro.vitorias=(outro.vitorias||0)+1;
  reg(eu,'⚔️ PvP: perdeu -50'); r.save(id,eu); r.save(idOutro,outro);
  await responder(sock,jid,msg,'⚔️ *PVP — VOCÊ PERDEU* 😖\n'+SEP+'\nSeu poder: *'+meuPoder+'* vs *'+poderDele+'* de @'+m[0].split('@')[0]+'\n💸 -50 moedas • 👛 Carteira: '+fmt(eu.moedas)+' moedas\nMelhora o equipamento na $loja!'); } };
