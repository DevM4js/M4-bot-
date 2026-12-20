// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="filadeespera";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"filadeespera",aliases:[],description:"Fila de espera do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{fila:[]}; const arg=norm(args[0]||'');
  if(arg==='entrar'){ if(e.fila.some(f=>f.id===quem(msg))){await responder(sock,chat,msg,'Você já está na fila! Posição '+(e.fila.findIndex(f=>f.id===quem(msg))+1));return;}
    e.fila.push({id:quem(msg),nome:nomeDe(msg)}); salvar(chat,e);
    await responder(sock,chat,msg,'🎟️ *'+nomeDe(msg)+'* entrou na fila! Posição '+e.fila.length); return; }
  if(arg==='sair'){ e.fila=e.fila.filter(f=>f.id!==quem(msg)); salvar(chat,e);
    await responder(sock,chat,msg,'🎟️ '+nomeDe(msg)+' saiu da fila.'); return; }
  if(arg==='proximo'){ if(!e.fila.length){await responder(sock,chat,msg,'Fila vazia!');return;}
    const chamado=e.fila.shift(); salvar(chat,e);
    await responder(sock,chat,msg,'📣 *'+chamado.nome+'*, é sua vez! (restam '+e.fila.length+' na fila)'); return; }
  await responder(sock,chat,msg,'🎟️ *FILA* ('+e.fila.length+')\n'+(e.fila.map((f,i)=>(i+1)+'. '+f.nome).join('\n')||'Fila vazia.')+'\n\n$filadeespera entrar • $filadeespera proximo');

 }};
