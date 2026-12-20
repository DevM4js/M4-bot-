// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="codigosecreto";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"codigosecreto",aliases:[],description:"Descubra o código de 4 dígitos com pistas",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat);
  const arg=(args[0]||'').trim();
  if(!e||arg==='novo'){ const digs=embaralha(['0','1','2','3','4','5','6','7','8','9']).slice(0,4).join('');
    e={codigo:digs,tentativas:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🔐 *CÓDIGO SECRETO*\nGerei um código de 4 dígitos diferentes.\nChute: $codigosecreto 1234\nEu digo quantos estão no lugar certo 🎯 e quantos estão no código mas fora do lugar 🔄.'); return; }
  if(!/^\d{4}$/.test(arg)){ await responder(sock,chat,msg,'🔐 Use: $codigosecreto 1234 (4 dígitos) • $codigosecreto novo recomeça'); return; }
  e.tentativas++;
  let certos=0,fora=0;
  for(let i=0;i<4;i++){ if(arg[i]===e.codigo[i]) certos++; else if(e.codigo.includes(arg[i])) fora++; }
  if(certos===4){ const t=e.tentativas; salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *'+nomeDe(msg)+' abriu o cofre!* Código '+arg+' em '+t+' tentativa(s). Manda $codigosecreto pra outro!'); return; }
  salvar(chat,e);
  await responder(sock,chat,msg,'🔐 '+arg+' → 🎯 '+certos+' no lugar certo • 🔄 '+fora+' fora do lugar (tentativa '+e.tentativas+')');

 }};
