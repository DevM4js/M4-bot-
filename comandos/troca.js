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
const db=require('../utils/db');
const prem=require('../utils/premium');
function nomeItem(idItem){ const item=r.itemPorId(idItem); const minerio=r.minerioPorId(idItem); return item?item.emoji+' '+item.nome:(minerio?minerio.emoji+' '+minerio.nome:idItem); }
function resolverIdItem(entrada,inventario){ const item=r.acharItem(entrada); const minerio=r.acharMinerio(entrada);
 const candidatos=[minerio&&minerio.id,item&&item.id].filter(Boolean);
 return candidatos.find(c=>(inventario||[]).includes(c))||candidatos[0]||null; }

module.exports={name:'troca',aliases:['trocaritem'],description:'Troca itens com outra pessoa: $troca @pessoa <meuItem> <itemDele> | $troca aceitar',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u:eu}=r.resolverConta(msg,sock); if(!eu) return semConta(sock,msg);
  const propostas=db.read('trocas.json',{});
  if((args[0]||'').toLowerCase()==='aceitar'){ const prop=propostas[id];
   if(!prop){ await responder(sock,jid,msg,'🔄 Nenhuma proposta de troca pra você aceitar agora.'); return; }
   if(Date.now()-prop.quando>10*60*1000){ delete propostas[id]; db.write('trocas.json',propostas); await responder(sock,jid,msg,'🔄 A proposta expirou (10 min). Pede pra propor de novo!'); return; }
   const {id:idOutro,u:outro}=r.contaDeIds([prop.de]);
   if(!outro){ await responder(sock,jid,msg,'🔄 Quem propôs não tem mais conta 😅'); return; }
   const idxMeu=eu.inventario.indexOf(prop.quero); const idxDele=outro.inventario.indexOf(prop.ofereco);
   if(idxMeu<0||idxDele<0){ delete propostas[id]; db.write('trocas.json',propostas); await responder(sock,jid,msg,'🔄 A troca falhou: alguém não tem mais o item combinado 😅'); return; }
   eu.inventario.splice(idxMeu,1); outro.inventario.splice(idxDele,1);
   eu.inventario.push(prop.ofereco); outro.inventario.push(prop.quero);
   delete propostas[id]; db.write('trocas.json',propostas);
   reg(eu,'🔄 Troca: deu '+prop.quero+', recebeu '+prop.ofereco); reg(outro,'🔄 Troca: deu '+prop.ofereco+', recebeu '+prop.quero);
   r.save(id,eu); r.save(idOutro,outro);
   await responder(sock,jid,msg,'🔄 *TROCA FEITA!* 🎉\n'+SEP+'\nVocê deu '+nomeItem(prop.quero)+' e recebeu '+nomeItem(prop.ofereco)+'!'); return; }
  const m=(msg.message&&msg.message.extendedTextMessage&&msg.message.extendedTextMessage.contextInfo&&msg.message.extendedTextMessage.contextInfo.mentionedJid)||[];
  if(!m.length||args.length<3){ await responder(sock,jid,msg,'🔄 *TROCA DE ITENS*\n'+SEP+'\nUse: $troca @pessoa <meuItem> <itemDele>\nEx: $troca @Ana ferro ouro\nA pessoa aceita com $troca aceitar (vale 10 min)'); return; }
  if(m[0].split('@')[0].replace(/[^0-9]/g,'')===id.split('@')[0].replace(/[^0-9]/g,'')){ await responder(sock,jid,msg,'😅 Trocar consigo mesmo não vale!'); return; }
  const meuItem=resolverIdItem(args[1],eu.inventario);
  if(!meuItem){ await responder(sock,jid,msg,'🔄 Não reconheci um dos itens 😅 Usa o nome certinho do $inventario.'); return; }
  if(!eu.inventario.includes(meuItem)){ await responder(sock,jid,msg,'🔄 Você não tem '+nomeItem(meuItem)+' pra oferecer.'); return; }
  const {id:idOutro,u:outro}=r.contaDeIds(await prem.idsDaPessoa(sock,jid,m[0]));
  if(!outro){ await responder(sock,jid,msg,'🔄 Essa pessoa ainda não tem conta ($criarconta).'); return; }
  const itemDele=resolverIdItem(args[2],outro.inventario);
  if(!itemDele){ await responder(sock,jid,msg,'🔄 Não reconheci o item da outra pessoa 😅'); return; }
  if(!outro.inventario.includes(itemDele)){ await responder(sock,jid,msg,'🔄 Essa pessoa não tem '+nomeItem(itemDele)+' no inventário.'); return; }
  propostas[idOutro]={de:id,ofereco:meuItem,quero:itemDele,quando:Date.now()};
  db.write('trocas.json',propostas);
  await responder(sock,jid,msg,'🔄 *PROPOSTA DE TROCA!*\n'+SEP+'\n@'+m[0].split('@')[0]+', te ofereceram '+nomeItem(meuItem)+' pelo seu '+nomeItem(itemDele)+'!\nAceita com *$troca aceitar* (vale 10 min)'); } };
