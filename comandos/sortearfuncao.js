// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="sortearfuncao";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"sortearfuncao",aliases:[],description:"Sorteia quem fica com cada função",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const partes=args.join(' ').split('|').map(s=>s.trim()).filter(Boolean);
  if(partes.length!==2){ await responder(sock,chat,msg,'🎭 Use: $sortearfuncao goleiro, zagueiro, atacante | Ana, Bruno, Carla'); return; }
  const funcoes=partes[0].split(',').map(s=>s.trim()).filter(Boolean);
  const pessoas=embaralha(partes[1].split(',').map(s=>s.trim()).filter(Boolean));
  if(!funcoes.length||pessoas.length<funcoes.length){ await responder(sock,chat,msg,'Precisa de pelo menos uma pessoa pra cada função!'); return; }
  await responder(sock,chat,msg,'🎭 *FUNÇÕES SORTEADAS*\n'+funcoes.map((f,i)=>'• '+f+': *'+pessoas[i]+'*').join('\n')+(pessoas.length>funcoes.length?'\nReservas: '+pessoas.slice(funcoes.length).join(', '):''));

 }};
