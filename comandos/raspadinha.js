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
module.exports={name:'raspadinha',aliases:['raspa'],description:'Raspadinha do RPG: custa 30 moedas, 3 iguais pagam prêmio',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'raspadinha',2*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🎟️ *RASPADINHA*\n'+SEP+'\nCalma, apostador! ⏳ Aguarde *'+tempoTxt(falta)+'* pra raspar outra.'); return; }
  if(u.moedas<30){ await responder(sock,jid,msg,'🎟️ A raspadinha custa *30 moedas* e você tem só '+fmt(u.moedas)+'. Trabalha com $trabalhar!'); return; }
  u.moedas-=30; cdMarca(u,'raspadinha');
  const simbolos=[{e:'🍒',p:60,w:30},{e:'🍋',p:90,w:25},{e:'⭐',p:150,w:18},{e:'💎',p:400,w:10},{e:'👑',p:1000,w:4},{e:'🍀',p:200,w:13}];
  const sorteado=()=>{ let t=simbolos.reduce((a,s)=>a+s.w,0),x=Math.random()*t; for(const s of simbolos){ x-=s.w; if(x<=0) return s; } return simbolos[0]; };
  const grade=Array.from({length:9},sorteado);
  const cont={}; grade.forEach(s=>{ cont[s.e]=(cont[s.e]||0)+1; });
  let premio=0,simboloPremio=null;
  for(const s of simbolos){ if(cont[s.e]>=3 && s.p>premio){ premio=s.p; simboloPremio=s; } }
  const sorteAtiva=u.buffs&&u.buffs.sorteAte&&u.buffs.sorteAte>Date.now();
  if(!premio&&sorteAtiva&&Math.random()<0.35){ premio=50; simboloPremio={e:'🔮'}; }
  let res=null; if(premio>0) res=r.creditar(u,premio);
  reg(u,'🎟️ Raspadinha: '+(premio>0?'+'+fmt(res.creditado):'-30')+' moedas'); r.save(id,u);
  const linhas=[0,1,2].map(i=>grade.slice(i*3,i*3+3).map(s=>s.e).join(' │ ')).join('\n');
  await responder(sock,jid,msg,'🎟️ *RASPADINHA DO M4*\n'+SEP+'\n'+linhas+'\n'+SEP+'\n'+(premio>0?'🎉 *3x '+simboloPremio.e+'! Você ganhou '+fmt(res.creditado)+' moedas!*':'😅 Não foi dessa vez... -30 moedas.')+(sorteAtiva?'\n🔮 Sorte do oráculo ativa!':'')+'\n👛 Carteira: *'+fmt(u.moedas)+' moedas*'); } };
