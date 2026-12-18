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
const MAGIAS=[{n:'Bola de Fogo',e:'🔥',efeito:'tesouro'},{n:'Cura Maior',e:'💚',efeito:'cura'},{n:'Raio Arcano',e:'⚡',efeito:'tesouro'},{n:'Escudo de Luz',e:'🛡️',efeito:'defesa'},{n:'Chuva de Ouro',e:'🌧️',efeito:'ouro'},{n:'Teleportação Menor',e:'🌀',efeito:'tesouro'},{n:'Bênção da Sorte',e:'🍀',efeito:'sorte'},{n:'Fúria do Dragão',e:'🐉',efeito:'dano'}];
module.exports={name:'magia',aliases:['lancarmagia','feitico'],description:'Lança uma magia aleatória e coleciona magias aprendidas (gasta energia)',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'magia',3*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🪄 *MAGIA*\n'+SEP+'\nSua mana tá recarregando ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  if((u.energia||0)<15){ await responder(sock,jid,msg,'😴 Sem energia/mana pra magia ('+(u.energia||0)+'/100).'); return; }
  cdMarca(u,'magia'); u.energia-=15;
  if(!Array.isArray(u.magiasAprendidas)) u.magiasAprendidas=[];
  const magia=vida.sorteia(MAGIAS);
  const nova=!u.magiasAprendidas.includes(magia.n);
  if(nova) u.magiasAprendidas.push(magia.n);
  let texto='';
  if(magia.efeito==='cura'){ const antes=u.vida; u.vida=Math.min(r.vidaMax(u),u.vida+40); texto='💚 Você recuperou '+(u.vida-antes)+' HP (HP: '+u.vida+'/'+r.vidaMax(u)+')'; }
  else if(magia.efeito==='ouro'){ const v=60+Math.floor(Math.random()*91); const res=r.creditar(u,v); reg(u,'🪄 Chuva de Ouro: +'+fmt(res.creditado)); texto='💰 Moedas caíram do céu: +*'+fmt(res.creditado)+' moedas*!'; }
  else if(magia.efeito==='defesa'){ u.buffs.defesaExtra=(u.buffs.defesaExtra||0)+3; texto='🛡️ Defesa permanente +3 (total extra: '+u.buffs.defesaExtra+')'; }
  else if(magia.efeito==='dano'){ u.buffs.danoExtra=(u.buffs.danoExtra||0)+3; texto='⚔️ Dano permanente +3 (total extra: '+u.buffs.danoExtra+')'; }
  else if(magia.efeito==='sorte'){ u.buffs.sorteAte=Date.now()+60*60*1000; texto='🍀 Sorte ativada por 1h: a $raspadinha fica mais generosa!'; }
  else { const v=30+Math.floor(Math.random()*61); const res=r.creditar(u,v); reg(u,'🪄 Magia '+magia.n+': +'+fmt(res.creditado)); texto='💰 A magia atraiu *'+fmt(res.creditado)+' moedas* pra você!'; }
  r.save(id,u); r.addXP(id,10);
  await responder(sock,jid,msg,'🪄 *MAGIA LANÇADA!*\n'+SEP+'\n'+magia.e+' *'+magia.n+'*'+(nova?' ✨ *NOVA MAGIA APRENDIDA!*':'')+'\n'+texto+'\n📖 Magias aprendidas: *'+u.magiasAprendidas.length+'/'+MAGIAS.length+'* • ⚡ Energia: '+u.energia+'/100'); } };
