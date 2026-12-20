// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="reacaorapida";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"reacaorapida",aliases:[],description:"Teste de reflexo: toque quando aparecer VALENDO",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='toque'){ if(!e||!e.valendo){ await responder(sock,chat,msg,'⏳ Ainda não! Espera o VALENDO... (queimou a largada 😅)'); return; }
    const ms=Date.now()-e.valendo; salvar(chat,null);
    await responder(sock,chat,msg,'⚡ *'+nomeDe(msg)+' reagiu em '+ms+'ms!* '+(ms<400?'Reflexo de gato! 🐱':ms<800?'Muito rápido!':'Boa!')+' Manda $reacaorapida pra tentar de novo.'); return; }
  e={valendo:0}; salvar(chat,e);
  await responder(sock,chat,msg,'⚡ *REAÇÃO RÁPIDA*\nPrepara o dedo... quando eu mandar *VALENDO*, responda $reacaorapida toque o mais rápido que der!');
  const espera=2000+Math.random()*4000;
  setTimeout(async()=>{ const atual=estado(chat); if(atual&&!atual.valendo){ atual.valendo=Date.now(); salvar(chat,atual);
    try{ await sock.sendMessage(chat,{text:'🟢 *VALENDO!* $reacaorapida toque'}); }catch(err){} } },espera);

 }};
