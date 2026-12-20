// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="completeafrase";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"completeafrase",aliases:[],description:"Complete a frase e veja as respostas do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const INICIOS=['Se eu ganhasse na loteria, a primeira coisa que eu faria é','O pior conselho que já me deram foi','Se eu pudesse jantar com qualquer pessoa, seria','Meu talento escondido é','Se o grupo fosse uma família, eu seria','A coisa mais estranha que já comi foi','Se eu tivesse um superpoder, seria','O lugar mais bonito que já vi foi','Se eu pudesse apagar uma invenção do mundo, seria','Minha desculpa mais usada pra atrasar é'];
  let e=estado(chat); const texto=args.join(' ').trim(); const arg=norm(args[0]||'');
  if(arg==='nova'||!e){ e={inicio:sorteia(INICIOS),respostas:[]}; salvar(chat,e);
    await responder(sock,chat,msg,'💬 *COMPLETE A FRASE*\n\n*'+e.inicio+'...*\n\nResponda: $completeafrase <sua continuação>\n$completeafrase ver mostra todas'); return; }
  if(arg==='ver'){ await responder(sock,chat,msg,'💬 *'+e.inicio+'...*\n\n'+(e.respostas.map(r=>'• '+r).join('\n')||'Ninguém respondeu ainda!')); return; }
  if(!texto){ await responder(sock,chat,msg,'💬 Complete: *'+e.inicio+'...*\nUse: $completeafrase <continuação>'); return; }
  e.respostas.push(nomeDe(msg)+': '+texto); salvar(chat,e);
  await responder(sock,chat,msg,'✅ Resposta de '+nomeDe(msg)+' registrada! ('+e.respostas.length+' no total — $completeafrase ver)');

 }};
