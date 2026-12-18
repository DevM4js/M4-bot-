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
function pegarPet(u,args){ const pets=u.pets||[]; const n=parseInt(args[0])||1; return pets[n-1]?{p:pets[n-1],n:n}:null; }
async function semPet(sock,msg){ await responder(sock,msg.key.remoteJid,msg,'🐾 *SEM PET*\n'+SEP+'\nVocê não tem esse pet 😅 Vê os seus com $pets ou adota com $adotar <tipo> [nome].'); }
module.exports={name:'passearpet',aliases:['passeiopet'],description:'Passeia com seu pet e ele pode achar moedas: $passearpet <numero>',
 async run(sock,msg,args){ const jid=msg.key.remoteJid; const {id,u}=r.resolverConta(msg,sock); if(!u) return semConta(sock,msg);
  const achado=pegarPet(u,args); if(!achado) return semPet(sock,msg);
  const falta=cdFalta(u,'passearpet',60*60*1000);
  if(falta>0){ await responder(sock,jid,msg,'🦮 *PASSEIO*\n'+SEP+'\nSeu pet ainda tá cansado do último passeio ⏳ Aguarde *'+tempoTxt(falta)+'*.'); return; }
  const p=achado.p; cdMarca(u,'passearpet');
  p.felicidade=Math.min(100,(p.felicidade||50)+15); p.fome=Math.min(100,(p.fome||50)+10);
  let achou=0; const sorte=Math.random();
  if(sorte<0.45) achou=10+Math.floor(Math.random()*41);
  else if(sorte<0.55){ const item=vida.sorteia(['pedra','carvao','ferro','madeira']); u.inventario.push(item); var itemAchado=item; }
  let res=null; if(achou>0){ res=r.creditar(u,achou); reg(u,'🦮 Passeio com '+p.nome+': +'+fmt(res.creditado)); }
  r.save(id,u); r.addXP(id,5);
  await responder(sock,jid,msg,'🦮 *PASSEIO COM '+String(p.nome).toUpperCase()+'!*\n'+SEP+'\n'+(achou>0?'💰 Ele farejou e achou *'+fmt(res.creditado)+' moedas* na rua!':(typeof itemAchado!=='undefined'?'🎒 Ele trouxe um item pra você: *'+itemAchado+'* (vê no $inventario)':'🌳 Passeio tranquilo, sem achados dessa vez.'))+'\n😊 Felicidade: *'+p.felicidade+'/100* • 🍖 Fome: '+p.fome+'/100 • ✨ +5 XP'); } };
