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
const CARGOS=['Estagiário','Assistente','Profissional','Sênior','Especialista','Gerente','Diretor','CEO 👑'];
module.exports={name:'promocao',aliases:['subircargo'],description:'Tenta promoção no seu emprego do RPG (prêmio + cargo maior)',
 async run(sock,msg){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  if(!u.emprego){ await responder(sock,jid,msg,'💼 Você ainda não tem emprego! Escolhe um com *$emprego* e depois tenta promoção.'); return; }
  const cargo=u.cargoNivel||0;
  if(cargo>=CARGOS.length-1){ await responder(sock,jid,msg,'👑 Você já é *CEO*, o topo da carreira! Não tem promoção acima disso 😎'); return; }
  const falta=cdFalta(u,'promocao',3*24*3600*1000);
  if(falta>0){ await responder(sock,jid,msg,'💼 *PROMOÇÃO*\n'+SEP+'\nSeu chefe pediu pra esperar a próxima avaliação ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  cdMarca(u,'promocao');
  const chance=Math.min(0.85,0.45+(u.level||1)*0.02+cargo*0.03);
  if(Math.random()<chance){ u.cargoNivel=cargo+1; const premio=200+(cargo+1)*150; const res=r.creditar(u,premio);
   reg(u,'💼 Promoção pra '+CARGOS[u.cargoNivel]+': +'+fmt(res.creditado)); r.save(id,u); r.addXP(id,30);
   await responder(sock,jid,msg,'🎉 *PROMOVIDO!*\n'+SEP+'\n💼 Novo cargo: *'+CARGOS[u.cargoNivel]+'* ('+u.emprego+')\n💰 Bônus: +*'+fmt(res.creditado)+' moedas* • ✨ +30 XP\n👛 Carteira: *'+fmt(r.get(id).moedas)+' moedas*'); return; }
  r.save(id,u);
  await responder(sock,jid,msg,'😅 *NÃO FOI DESSA VEZ*\n'+SEP+'\nSeu chefe achou cedo pra sair de *'+CARGOS[cargo]+'*. Trabalha mais ($trabalhar, $horaextra) e tenta de novo em 3 dias!'); } };
