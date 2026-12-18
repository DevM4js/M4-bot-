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
function lerGuildas(){ const d=db.read('guildas.json',{}); return (d&&typeof d==='object'&&!Array.isArray(d))?d:{}; }

module.exports={name:'guilda',aliases:['guild'],description:'Guildas do RPG: $guilda criar <nome> | entrar <nome> | sair | info | lista',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const guildas=lerGuildas();
  const sub=(args[0]||'').toLowerCase();
  const nome=args.slice(1).join(' ').trim();
  const minha=Object.entries(guildas).find(([,g])=>(g.membros||[]).includes(id));
  if(sub==='criar'){ if(minha){ await responder(sock,jid,msg,'🏰 Você já está na guilda *'+minha[0]+'*. Sai dela com $guilda sair antes de criar outra.'); return; }
   if(!nome||nome.length<3){ await responder(sock,jid,msg,'🏰 Use: $guilda criar <nome da guilda>\nCusta *500 moedas*. Ex: $guilda criar Dragões do M4'); return; }
   if(guildas[nome]){ await responder(sock,jid,msg,'🏰 Já existe uma guilda chamada *'+nome+'*. Entra nela com $guilda entrar '+nome); return; }
   if(u.moedas<500){ await responder(sock,jid,msg,'💸 Criar guilda custa *500 moedas* e você tem só '+fmt(u.moedas)+'.'); return; }
   u.moedas-=500; guildas[nome]={lider:id,membros:[id],criada:new Date().toLocaleDateString('pt-BR')};
   db.write('guildas.json',guildas); reg(u,'🏰 Criou a guilda '+nome+': -500'); r.save(id,u);
   await responder(sock,jid,msg,'🏰 *GUILDA CRIADA!* 🎉\n'+SEP+'\n⚔️ *'+nome+'*\n👑 Líder: você • 👥 Membros: 1\nConvida a galera: $guilda entrar '+nome); return; }
  if(sub==='entrar'){ if(minha){ await responder(sock,jid,msg,'🏰 Você já está na guilda *'+minha[0]+'*.'); return; }
   const g=guildas[nome];
   if(!g){ await responder(sock,jid,msg,'🏰 Guilda *'+(nome||'?')+'* não encontrada. Vê as que existem com $guilda lista.'); return; }
   g.membros.push(id); db.write('guildas.json',guildas);
   await responder(sock,jid,msg,'🏰 *VOCÊ ENTROU NA GUILDA!* 🎉\n'+SEP+'\n⚔️ *'+nome+'* • 👥 Agora são '+g.membros.length+' membro(s)'); return; }
  if(sub==='sair'){ if(!minha){ await responder(sock,jid,msg,'🏰 Você não está em nenhuma guilda.'); return; }
   const [nomeG,g]=minha; g.membros=g.membros.filter(m=>m!==id);
   if(!g.membros.length) delete guildas[nomeG]; else if(g.lider===id) g.lider=g.membros[0];
   db.write('guildas.json',guildas);
   await responder(sock,jid,msg,'🏰 Você saiu da guilda *'+nomeG+'*. Até logo, aventureiro! 👋'); return; }
  if(sub==='lista'){ const lista=Object.entries(guildas).sort((a,b)=>b[1].membros.length-a[1].membros.length).slice(0,10);
   await responder(sock,jid,msg,'🏰 *GUILDAS DO REINO*\n'+SEP+'\n'+(lista.length?lista.map(([n,g],i)=>(i+1)+'. ⚔️ *'+n+'* — '+g.membros.length+' membro(s)').join('\n'):'Nenhuma guilda ainda! Cria a primeira com $guilda criar <nome> (500 moedas)')); return; }
  await responder(sock,jid,msg,'🏰 *GUILDAS*\n'+SEP+'\n'+(minha?'Sua guilda: ⚔️ *'+minha[0]+'* ('+minha[1].membros.length+' membro(s))'+(minha[1].lider===id?' 👑 você é o líder':''):'Você não está em nenhuma guilda.')+'\n\n• $guilda criar <nome> (500 moedas)\n• $guilda entrar <nome>\n• $guilda sair\n• $guilda lista'); } };
