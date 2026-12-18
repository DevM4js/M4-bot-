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
module.exports={name:'ferias',aliases:['descansar'],description:'Tira férias: restaura vida e energia (custa 100 moedas, 1x por semana)',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'ferias',7*24*3600*1000);
  if(falta>0){ await responder(sock,jid,msg,'🏖️ *FÉRIAS*\n'+SEP+'\nVocê acabou de voltar de férias! ⏳ Próximas em *'+tempoTxt(falta)+'*.'); return; }
  if(u.moedas<100){ await responder(sock,jid,msg,'🏖️ Férias custam *100 moedas* e você tem só '+fmt(u.moedas)+'.'); return; }
  u.moedas-=100; cdMarca(u,'ferias'); u.vida=r.vidaMax(u); u.energia=100;
  (u.pets||[]).forEach(p=>{ p.fome=Math.max(0,(p.fome||50)-40); p.felicidade=Math.min(100,(p.felicidade||50)+30); });
  reg(u,'🏖️ Férias: -100 moedas'); r.save(id,u); r.addXP(id,20);
  const lugares=['praia paradisíaca 🏖️','chalé na montanha 🏔️','fazenda da vó 🌻','resort com piscina 🏊','camping na floresta 🏕️'];
  await responder(sock,jid,msg,'🏖️ *FÉRIAS MERECIDAS!*\n'+SEP+'\nVocê descansou numa '+vida.sorteia(lugares)+'\n❤️ Vida cheia: *'+u.vida+'/'+r.vidaMax(u)+' HP* • ⚡ Energia: *100*\n'+((u.pets||[]).length?'🐾 Seus pets também relaxaram!\n':'')+'✨ +20 XP • 👛 Carteira: '+fmt(u.moedas)+' moedas'); } };
