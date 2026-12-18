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
module.exports={name:'arena',aliases:['coliseu'],description:'Luta na arena contra um gladiador do seu nível por moedas e XP',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'arena',10*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🏟️ *ARENA*\n'+SEP+'\nA torcida tá descansando ⏳ Aguarde *'+tempoTxt(falta)+'* pra próxima luta.'); return; }
  if(u.vida<20){ await responder(sock,jid,msg,'❤️ Você tá com só '+u.vida+' HP! Se cura com $curar antes de entrar na arena.'); return; }
  cdMarca(u,'arena');
  const nomes=['Brutus','Valquíria','Sombra','Titã','Fera','Gladiador X','Rainha da Arena'];
  const inimigo=vida.sorteia(nomes);
  const poderInimigo=30+(u.level||1)*12+Math.floor(Math.random()*40);
  const meuPoder=r.poderTotal(u)+Math.floor(Math.random()*40);
  const danoRecebido=Math.max(3,Math.floor(poderInimigo/6)-Math.floor(r.defesaTotal(u)/3));
  u.vida=Math.max(1,u.vida-danoRecebido);
  if(meuPoder>=poderInimigo){ const premio=60+(u.level||1)*15+Math.floor(Math.random()*61); const res=r.creditar(u,premio);
   u.vitorias=(u.vitorias||0)+1; reg(u,'🏟️ Arena: venceu '+inimigo+' +'+fmt(res.creditado)); r.save(id,u); r.addXP(id,20);
   await responder(sock,jid,msg,'🏟️ *VITÓRIA NA ARENA!* 🏆\n'+SEP+'\n⚔️ Você derrotou *'+inimigo+'* (poder '+poderInimigo+' vs seu '+meuPoder+')\n💰 +*'+fmt(res.creditado)+' moedas* • ✨ +20 XP\n❤️ HP: '+u.vida+'/'+r.vidaMax(u)+' (-'+danoRecebido+') • 🏆 Vitórias: '+u.vitorias); return; }
  u.derrotas=(u.derrotas||0)+1; r.save(id,u); r.addXP(id,5);
  await responder(sock,jid,msg,'🏟️ *DERROTA NA ARENA* 😖\n'+SEP+'\n⚔️ *'+inimigo+'* (poder '+poderInimigo+') foi mais forte que você ('+meuPoder+')\n❤️ HP: '+u.vida+'/'+r.vidaMax(u)+' (-'+danoRecebido+') • ✨ +5 XP de experiência\nMelhora seu equipamento na $loja e volta!'); } };
