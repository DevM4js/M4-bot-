// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const CHAVE="duelodados";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"duelodados",aliases:[],description:"Duelo de dados com alguém",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){ await responder(sock,chat,msg,'🎲 Use: $duelodados @pessoa — cada um rola 2 dados, maior soma vence!'); return; }
  const rolar=()=>[1+Math.floor(Math.random()*6),1+Math.floor(Math.random()*6)];
  const meus=rolar(), deles=rolar();
  const sm=meus[0]+meus[1], sd=deles[0]+deles[1];
  const resultado=sm>sd?'🏆 *'+nomeDe(msg)+' venceu o duelo!*':sd>sm?'🏆 *'+alvoInfo.texto+' venceu o duelo!*':'🤝 *Empate no duelo!*';
  await sock.sendMessage(chat,{text:'🎲 *DUELO DE DADOS*\n'+nomeDe(msg)+': ['+meus.join(']+[')+'] = '+sm+'\n'+alvoInfo.texto+': ['+deles.join(']+[')+'] = '+sd+'\n'+resultado,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});

 }};
