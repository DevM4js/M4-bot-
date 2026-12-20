// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="batalhaderimas";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"batalhaderimas",aliases:[],description:"Batalha de rimas: tema, versos e votação",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const TEMAS=['o grupo','segunda-feira','futebol','comida da vó','celular sem bateria','chuva no rolê','dinheiro no bolso','o bot do grupo','férias','acordar cedo'];
  let e=estado(chat); const texto=args.join(' ').trim(); const arg=norm(args[0]||'');
  if(arg==='nova'||!e){ e={tema:sorteia(TEMAS),versos:[],votos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🎤 *BATALHA DE RIMAS*\nTema: *'+e.tema+'*\nManda seu verso: $batalhaderimas <seu verso rimado>\nDepois votem: $batalhaderimas votar <número> • $batalhaderimas ver'); return; }
  if(arg==='ver'){ await responder(sock,chat,msg,'🎤 *Tema: '+e.tema+'*\n'+(e.versos.map((v,i)=>(i+1)+'. '+v+' ('+(e.votos[i]||0)+' votos)').join('\n')||'Nenhum verso ainda!')); return; }
  if(arg==='votar'){ const n=parseInt(args[1])-1; if(!(n>=0&&n<e.versos.length)){await responder(sock,chat,msg,'Vote num verso válido: $batalhaderimas votar 1');return;}
    e.votos[n]=(e.votos[n]||0)+1; salvar(chat,e);
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' pro verso '+(n+1)+'! (total '+(e.votos[n])+' )'); return; }
  if(texto.length<5){ await responder(sock,chat,msg,'🎤 Tema: *'+e.tema+'* — mande um verso: $batalhaderimas <verso>'); return; }
  e.versos.push(nomeDe(msg)+': '+texto); salvar(chat,e);
  await responder(sock,chat,msg,'🎤 Verso '+(e.versos.length)+' de '+nomeDe(msg)+' entrou na batalha! Votem com $batalhaderimas votar '+(e.versos.length));

 }};
