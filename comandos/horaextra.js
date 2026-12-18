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
module.exports={name:'horaextra',aliases:['extra'],description:'Faz hora extra no emprego: ganha mais, gasta energia',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  if(!u.emprego){ await responder(sock,jid,msg,'💼 Hora extra de quê, se você não tem emprego? Escolhe um com *$emprego*!'); return; }
  const falta=cdFalta(u,'horaextra',30*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'⏰ *HORA EXTRA*\n'+SEP+'\nVocê já fez hora extra agora há pouco ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  if((u.energia||0)<20){ await responder(sock,jid,msg,'😴 Você tá sem energia ('+(u.energia||0)+'/100). Descansa com $ferias ou espera recuperar!'); return; }
  u.energia-=20; cdMarca(u,'horaextra');
  const ganho=40+Math.floor(Math.random()*51)+(u.cargoNivel||0)*15;
  const res=r.creditar(u,ganho); reg(u,'⏰ Hora extra: +'+fmt(res.creditado)); r.save(id,u); r.addXP(id,8);
  await responder(sock,jid,msg,'⏰ *HORA EXTRA FEITA!*\n'+SEP+'\n💼 Você ralou além do expediente como '+u.emprego+'\n💰 +*'+fmt(res.creditado)+' moedas* • ⚡ Energia: '+u.energia+'/100 • ✨ +8 XP\n👛 Carteira: *'+fmt(r.get(id).moedas)+' moedas*'); } };
