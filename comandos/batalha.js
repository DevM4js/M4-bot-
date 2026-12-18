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
module.exports={name:'batalha',aliases:['ondas'],description:'Batalha em 3 ondas de inimigos: quanto mais longe, maior o prêmio',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'batalha',15*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🛡️ *BATALHA*\n'+SEP+'\nSuas tropas estão se recuperando ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  if(u.vida<30){ await responder(sock,jid,msg,'❤️ Você tá com só '+u.vida+' HP! Se cura com $curar antes da batalha.'); return; }
  cdMarca(u,'batalha');
  const ondas=[{n:'Goblins 🟢',p:25},{n:'Orcs 🪓',p:55},{n:'Cavaleiro Negro 🌑',p:95}];
  let premio=0,linhas=[],venceu=0;
  for(let i=0;i<ondas.length;i++){ const o=ondas[i];
   const poderInimigo=o.p+(u.level||1)*8+Math.floor(Math.random()*30);
   const meuPoder=r.poderTotal(u)+Math.floor(Math.random()*35);
   const dano=Math.max(2,Math.floor(poderInimigo/7)-Math.floor(r.defesaTotal(u)/3));
   u.vida=Math.max(1,u.vida-dano);
   if(meuPoder>=poderInimigo){ venceu++; premio+=40+(i+1)*35; linhas.push('✅ Onda '+(i+1)+' — '+o.n+' derrotados! (-'+dano+' HP)'); }
   else { linhas.push('❌ Onda '+(i+1)+' — '+o.n+' te pararam! (-'+dano+' HP)'); break; } }
  let res=null; if(premio>0) res=r.creditar(u,premio);
  if(venceu===3) u.vitorias=(u.vitorias||0)+1;
  reg(u,'🛡️ Batalha: '+venceu+'/3 ondas +'+fmt(res?res.creditado:0)); r.save(id,u); r.addXP(id,10+venceu*10);
  await responder(sock,jid,msg,'🛡️ *BATALHA EM ONDAS*\n'+SEP+'\n'+linhas.join('\n')+'\n'+SEP+'\n'+(venceu===3?'🏆 *VITÓRIA TOTAL!* ':'')+'💰 Prêmio: *'+fmt(res?res.creditado:0)+' moedas* • ✨ +'+(10+venceu*10)+' XP\n❤️ HP: '+u.vida+'/'+r.vidaMax(u)); } };
