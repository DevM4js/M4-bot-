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
module.exports={name:'escavar',aliases:['cavar'],description:'Escava em busca de tesouros enterrados e minérios raros',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'escavar',5*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'⛏️ *ESCAVAR*\n'+SEP+'\nSeus braços estão cansados ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  cdMarca(u,'escavar');
  const sorte=Math.random(); let texto='';
  if(sorte<0.08){ const bau=150+Math.floor(Math.random()*251); const res=r.creditar(u,bau); reg(u,'⛏️ Escavou um baú: +'+fmt(res.creditado)); texto='🎁 *BAÚ ENTERRADO!* Você achou *'+fmt(res.creditado)+' moedas* de um pirata esquecido!'; }
  else if(sorte<0.45){ const item=vida.sorteia(['pedra','carvao','ferro','ouro','madeira']); u.inventario.push(item); const min=r.minerioPorId(item); texto='⛏️ Você escavou e achou: '+(min?min.emoji+' *'+min.nome+'*':'*'+item+'*')+' (vê no $inventario, vende no $mercador)'; }
  else if(sorte<0.55){ const dano=5+Math.floor(Math.random()*11); u.vida=Math.max(1,u.vida-dano); texto='🕷️ Uma aranha gigante saiu do buraco e te mordeu! -'+dano+' HP (HP: '+u.vida+'/'+r.vidaMax(u)+')'; }
  else texto=vida.sorteia(['🪨 Só pedra e terra dessa vez...','🦴 Você achou ossos antigos, sem valor.','🕳️ Um buraco fundo e vazio. Nada aqui.']);
  r.save(id,u); r.addXP(id,6);
  await responder(sock,jid,msg,'⛏️ *ESCAVAÇÃO*\n'+SEP+'\n'+texto+'\n✨ +6 XP'); } };
