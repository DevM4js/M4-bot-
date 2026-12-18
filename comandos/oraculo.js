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
module.exports={name:'oraculo',aliases:['profecia'],description:'Consulta o oráculo: profecia + sorte por 1 hora',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const falta=cdFalta(u,'oraculo',60*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🔮 *ORÁCULO*\n'+SEP+'\nA bola de cristal ainda tá embaçada ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  cdMarca(u,'oraculo'); u.buffs.sorteAte=Date.now()+60*60*1000;
  const profecias=['Vejo moedas brilhando no seu caminho próximo...','Um aliado inesperado vai te ajudar em breve.','Cuidado com apostas hoje: a sorte sorri, mas cobra.','Sua próxima batalha guarda uma grande vitória.','Um tesouro enterrado espera por quem escava com paciência.','O vento traz notícias boas do mercado da feira.','Seu pet guarda um segredo feliz pra você.'];
  let extra='';
  if(Math.random()<0.25){ const v=40+Math.floor(Math.random()*61); const res=r.creditar(u,v); reg(u,'🔮 Oferenda do oráculo: +'+fmt(res.creditado)); extra='\n🎁 O oráculo te deu uma oferenda: +*'+fmt(res.creditado)+' moedas*!'; }
  r.save(id,u); r.addXP(id,8);
  await responder(sock,jid,msg,'🔮 *O ORÁCULO FALA...*\n'+SEP+'\n_"'+vida.sorteia(profecias)+'"_\n🍀 *Sorte ativada por 1 hora* (ajuda na $raspadinha!)'+extra+'\n✨ +8 XP'); } };
