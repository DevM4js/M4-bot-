// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="palavrasencadeadas";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"palavrasencadeadas",aliases:[],description:"Corrente de palavras: a próxima começa com a última letra",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const palavra=norm(args[0]||'');
  if(!e||palavra==='nova'){ e={ultima:'casa',usadas:['casa'],pontos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🔗 *PALAVRAS ENCADEADAS*\nComeço com: *casa*\nPróxima palavra tem que começar com *A*: $palavrasencadeadas abacaxi'); return; }
  if(!palavra){ await responder(sock,chat,msg,'🔗 Última palavra: *'+e.ultima+'* — mande uma começando com *'+e.ultima.slice(-1).toUpperCase()+'*: $palavrasencadeadas <palavra>'); return; }
  const letra=e.ultima.slice(-1);
  if(palavra.length<3){ await responder(sock,chat,msg,'Palavra muito curta! Mínimo 3 letras.'); return; }
  if(!palavra.startsWith(letra)){ await responder(sock,chat,msg,'❌ Tem que começar com *'+letra.toUpperCase()+'* (última: '+e.ultima+')'); return; }
  if(e.usadas.includes(palavra)){ await responder(sock,chat,msg,'❌ *'+palavra+'* já foi usada nessa corrente!'); return; }
  e.usadas.push(palavra); e.ultima=palavra; const eu=nomeDe(msg); e.pontos[eu]=(e.pontos[eu]||0)+1; salvar(chat,e);
  await responder(sock,chat,msg,'✅ *'+palavra+'* (+1 pra '+eu+', total '+e.pontos[eu]+')\nPróxima começa com *'+palavra.slice(-1).toUpperCase()+'* — corrente com '+e.usadas.length+' palavras!');

 }};
