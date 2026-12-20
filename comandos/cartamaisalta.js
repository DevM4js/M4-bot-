// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const { resolverAlvo } = require('../utils/mencao');
const CHAVE="cartamaisalta";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"cartamaisalta",aliases:[],description:"Duelo de carta mais alta com alguém",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const alvoInfo=await resolverAlvo(sock,msg,args,'');
  if(!alvoInfo.temAlvo){ await responder(sock,chat,msg,'🃏 Use: $cartamaisalta @pessoa — quem tirar a carta maior vence!'); return; }
  const valores=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
  const naipes=['♠️','♥️','♦️','♣️'];
  const tirar=()=>{ const i=Math.floor(Math.random()*13); return {texto:valores[i]+sorteia(naipes),forca:i}; };
  const minha=tirar(), dele=tirar();
  const resultado=minha.forca>dele.forca?'🏆 *'+nomeDe(msg)+' venceu!*':dele.forca>minha.forca?'🏆 *'+alvoInfo.texto+' venceu!*':'🤝 *Empate!*';
  await sock.sendMessage(chat,{text:'🃏 *CARTA MAIS ALTA*\n'+nomeDe(msg)+' tirou '+minha.texto+'\n'+alvoInfo.texto+' tirou '+dele.texto+'\n'+resultado,...(alvoInfo.mentions.length?{mentions:alvoInfo.mentions}:{})},{quoted:msg});

 }};
