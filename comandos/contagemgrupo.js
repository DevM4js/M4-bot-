// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="contagemgrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"contagemgrupo",aliases:[],description:"Contem juntos até onde conseguirem sem errar",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{atual:0,recorde:0,ultimo:''};
  const arg=(args[0]||'').trim();
  if(!arg){ await responder(sock,chat,msg,'🔢 *CONTAGEM DO GRUPO*\nEstamos no *'+e.atual+'* (recorde: '+e.recorde+'). Próximo número: $contagemgrupo '+(e.atual+1)+'\nErrou ou repetiu, volta pro zero!'); return; }
  const n=parseInt(arg);
  if(n===e.atual+1){ e.atual=n; e.ultimo=quem(msg); if(n>e.recorde)e.recorde=n; salvar(chat,e);
    await responder(sock,chat,msg,'✅ *'+n+'* — '+nomeDe(msg)+' manteve a contagem! Próximo: '+(n+1)); }
  else { const era=e.atual; e.atual=0; salvar(chat,e);
    await responder(sock,chat,msg,'💥 *'+nomeDe(msg)+' errou!* Era '+(era+1)+', não '+arg+'. Contagem zerada (recorde: '+e.recorde+'). Recomeça com $contagemgrupo 1'); }

 }};
