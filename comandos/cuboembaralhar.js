// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="cuboembaralhar";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"cuboembaralhar",aliases:[],description:"Embaralhamento oficial pra cubo mágico + cronômetro",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='tempo'){ if(!e||!e.inicio){ await responder(sock,chat,msg,'Gere um embaralhamento primeiro: $cuboembaralhar'); return; }
    const seg=((Date.now()-e.inicio)/1000).toFixed(2); salvar(chat,null);
    await responder(sock,chat,msg,'🧊 *'+nomeDe(msg)+' resolveu o cubo em '+seg+'s!*'); return; }
  const movimentos=['R','L','U','D','F','B']; const sufixos=['',"'",'2'];
  const seq=[]; let ultimo='';
  for(let i=0;i<20;i++){ let m; do{ m=sorteia(movimentos); }while(m===ultimo); ultimo=m; seq.push(m+sorteia(sufixos)); }
  e={inicio:Date.now()}; salvar(chat,e);
  await responder(sock,chat,msg,'🧊 *EMBARALHAMENTO DO CUBO* (20 movimentos)\n\n*'+seq.join(' ')+'\n\nEmbaralhe seu cubo, resolva e mande $cuboembaralhar tempo quando terminar!');

 }};
