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
const prem=require('../utils/premium');
function nomeItem(idItem){ const item=r.itemPorId(idItem); const minerio=r.minerioPorId(idItem); return item?item.emoji+' '+item.nome:(minerio?minerio.emoji+' '+minerio.nome:idItem); }

module.exports={name:'correio',aliases:['enviaritem'],description:'Envia um item do seu inventário pra outra pessoa (taxa de 10): $correio @pessoa <item>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u:eu}=r.resolverConta(msg,sock); if(!eu) return semConta(sock,msg);
  const m=(msg.message&&msg.message.extendedTextMessage&&msg.message.extendedTextMessage.contextInfo&&msg.message.extendedTextMessage.contextInfo.mentionedJid)||[];
  if(!m.length||args.length<2){ await responder(sock,jid,msg,'📬 *CORREIO DO REINO*\n'+SEP+'\nUse: $correio @pessoa <item>\nEx: $correio @Ana ouro\nTaxa de entrega: 10 moedas'); return; }
  if(m[0].split('@')[0].replace(/[^0-9]/g,'')===id.split('@')[0].replace(/[^0-9]/g,'')){ await responder(sock,jid,msg,'😅 Enviar correio pra si mesmo não vale!'); return; }
  let item=r.acharItem(args.slice(1).join(' ')); let minerio=r.acharMinerio(args.slice(1).join(' '));
  const candidatos=[minerio&&minerio.id,item&&item.id].filter(Boolean);
  const idItem=candidatos.find(c=>eu.inventario.includes(c))||candidatos[0]||null;
  item=idItem?r.itemPorId(idItem):null; minerio=idItem?r.minerioPorId(idItem):null;
  if(!idItem){ await responder(sock,jid,msg,'📬 Não conheço esse item 😅 Vê seu $inventario.'); return; }
  const idx=eu.inventario.indexOf(idItem);
  if(idx<0){ await responder(sock,jid,msg,'📬 Você não tem '+nomeItem(idItem)+' no inventário.'); return; }
  if(item&&Object.values(eu.equipado||{}).includes(idItem)){ await responder(sock,jid,msg,'📬 Esse item tá equipado! Desequipa antes de enviar.'); return; }
  if(eu.moedas<10){ await responder(sock,jid,msg,'📬 A taxa do correio é *10 moedas* e você tem só '+fmt(eu.moedas)+'.'); return; }
  const {id:idOutro,u:outro}=r.contaDeIds(await prem.idsDaPessoa(sock,jid,m[0]));
  if(!outro){ await responder(sock,jid,msg,'📬 Essa pessoa ainda não tem conta ($criarconta), o correio não tem onde entregar 😅'); return; }
  eu.inventario.splice(idx,1); eu.moedas-=10; outro.inventario.push(idItem);
  if(!Array.isArray(outro.correioRecebido)) outro.correioRecebido=[];
  outro.correioRecebido.unshift({de:msg.pushName||'Alguém',item:idItem,data:new Date().toLocaleDateString('pt-BR')});
  outro.correioRecebido=outro.correioRecebido.slice(0,20);
  reg(eu,'📬 Correio: enviou '+idItem+' (-10 taxa)'); reg(outro,'📬 Correio: recebeu '+idItem);
  r.save(id,eu); r.save(idOutro,outro);
  await responder(sock,jid,msg,'📬 *CORREIO ENTREGUE!* 🎉\n'+SEP+'\nVocê enviou '+nomeItem(idItem)+' pra @'+m[0].split('@')[0]+'\nTaxa: 10 moedas • 👛 Carteira: '+fmt(eu.moedas)+' moedas'); } };
