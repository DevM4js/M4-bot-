// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const CHAVE="cavalinho";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"cavalinho",aliases:[],description:"Levar alguém de cavalinho nas costas",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){ await responder(sock,chat,msg,'🐴 *$'+CHAVE+'*\nLeve alguém de cavalinho.\nUse: $'+CHAVE+' @pessoa'); return; }
  const FRASES=["🐴 {eu} colocou {alvo} nas costas e saiu de cavalinho pelo grupo! Segura firme!", "🐴 Cavalinho liberado: {alvo} montou nas costas de {eu}. Iiih, lá vai!", "🐴 {eu} virou o cavalinho oficial de {alvo}. Próxima parada: a cozinha!"];
  const texto=sorteia(FRASES).split('{alvo}').join(alvoInfo.texto).split('{eu}').join(nomeDe(msg));
  await sock.sendMessage(chat,{text:texto,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});

 }};
