// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="duplasaleatorias";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"duplasaleatorias",aliases:[],description:"Forma duplas aleatórias de uma lista",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const nomes=args.join(' ').split(',').map(s=>s.trim()).filter(Boolean);
  if(nomes.length<4){ await responder(sock,chat,msg,'👥 Use: $duplasaleatorias Ana, Bruno, Carla, Diego, Eva, Fabio'); return; }
  const embaralhados=embaralha(nomes); const linhas=[];
  for(let i=0;i+1<embaralhados.length;i+=2) linhas.push('Dupla '+(linhas.length+1)+': *'+embaralhados[i]+'* + *'+embaralhados[i+1]+'*');
  if(embaralhados.length%2) linhas.push('Sobrou (entra de trio ou espera): *'+embaralhados[embaralhados.length-1]+'*');
  await responder(sock,chat,msg,'👥 *DUPLAS SORTEADAS*\n'+linhas.join('\n'));

 }};
