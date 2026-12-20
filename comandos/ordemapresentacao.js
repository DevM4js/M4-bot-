// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="ordemapresentacao";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"ordemapresentacao",aliases:[],description:"Sorteia a ordem de apresentação",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const nomes=args.join(' ').split(',').map(s=>s.trim()).filter(Boolean);
  if(nomes.length<2){ await responder(sock,chat,msg,'🎤 Use: $ordemapresentacao Ana, Bruno, Carla, Diego'); return; }
  const ordem=embaralha(nomes);
  await responder(sock,chat,msg,'🎤 *ORDEM DE APRESENTAÇÃO*\n'+ordem.map((n,i)=>(i+1)+'º *'+n+'*').join('\n')+'\nBoa sorte a todos! 🍀');

 }};
