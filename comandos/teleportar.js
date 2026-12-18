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
module.exports={name:'teleportar',aliases:['teleporte'],description:'Teleporta pra um lugar aleatório do reino (custa 50 moedas)',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'teleportar',10*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🌀 *TELEPORTE*\n'+SEP+'\nO portal ainda tá recarregando ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  if(u.moedas<50){ await responder(sock,jid,msg,'🌀 O teleporte custa *50 moedas* e você tem só '+fmt(u.moedas)+'.'); return; }
  u.moedas-=50; cdMarca(u,'teleportar');
  const lugares=[{n:'uma caverna de cristais 💎',tipo:'tesouro'},{n:'o topo de uma torre antiga 🗼',tipo:'tesouro'},{n:'uma floresta encantada 🌲',tipo:'cura'},{n:'um templo esquecido 🏛️',tipo:'item'},{n:'o covil de um troll 👹',tipo:'perigo'},{n:'uma praia deserta 🏖️',tipo:'cura'},{n:'o mercado de uma cidade distante 🏙️',tipo:'tesouro'}];
  const lugar=vida.sorteia(lugares); let texto='';
  if(lugar.tipo==='tesouro'){ const v=70+Math.floor(Math.random()*151); const res=r.creditar(u,v); reg(u,'🌀 Teleporte: +'+fmt(res.creditado)); texto='💰 Lá você achou *'+fmt(res.creditado)+' moedas* esquecidas!'; }
  else if(lugar.tipo==='cura'){ u.vida=r.vidaMax(u); u.energia=100; texto='✨ O lugar tinha energia mágica: vida e energia restauradas!'; }
  else if(lugar.tipo==='item'){ const item=vida.sorteia(['ouro','esmeralda','ervamedicinal','flordourada']); u.inventario.push(item); const min=r.minerioPorId(item); texto='🎒 Você trouxe de lá: '+(min?min.emoji+' *'+min.nome+'*':'*'+item+'*'); }
  else { const dano=10+Math.floor(Math.random()*16); u.vida=Math.max(1,u.vida-dano); texto='😱 Você fugiu por pouco! -'+dano+' HP (HP: '+u.vida+'/'+r.vidaMax(u)+')'; }
  r.save(id,u); r.addXP(id,8);
  await responder(sock,jid,msg,'🌀 *TELEPORTE!*\n'+SEP+'\nVocê apareceu em '+lugar.n+'\n'+texto+'\n✨ +8 XP • 👛 Carteira: '+fmt(u.moedas)+' moedas'); } };
