// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="mestremandou";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"mestremandou",aliases:[],description:"O mestre mandou: faça a ação primeiro",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const ACOES=[['pular','pule'],['girar','gire'],['bater palmas','palmas'],['miar','miau'],['latir','au'],['dançar','dance'],['gritar','grite'],['rir','haha']];
  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='iniciar'||!e){ const acao=sorteia(ACOES); e={acao:acao[1],pontos:(e&&e.pontos)||{}}; salvar(chat,e);
    await responder(sock,chat,msg,'👑 *O MESTRE MANDOU*... '+acao[0]+'!\nQuem fizer primeiro: $mestremandou '+acao[1]); return; }
  if(arg===norm(e.acao||'')){ const eu=nomeDe(msg); e.pontos[eu]=(e.pontos[eu]||0)+1;
    const pts=e.pontos[eu]; e.acao=null; salvar(chat,e);
    await responder(sock,chat,msg,'🏆 *'+eu+' obedeceu o mestre primeiro!* (+1, total '+pts+') $mestremandou iniciar pra próxima!'); return; }
  if(arg){ await responder(sock,chat,msg,'❌ O mestre não mandou isso, '+nomeDe(msg)+'!'); return; }
  await responder(sock,chat,msg,'👑 Use: $mestremandou iniciar');

 }};
