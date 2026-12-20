// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="rimapalavra";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"rimapalavra",aliases:[],description:"Mande uma palavra que rima com a do bot",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const PALAVRAS=[['amor','or'],['coração','ão'],['flor','or'],['céu','éu'],['mar','ar'],['sol','ol'],['lua','ua'],['vento','ento'],['festa','esta'],['casa','asa']];
  let e=estado(chat); const palavra=norm(args[0]||'');
  if(!e||palavra==='nova'){ const p=sorteia(PALAVRAS); e={palavra:p[0],final:p[1],pontos:(e&&e.pontos)||{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🎵 *RIMA AÍ!*\nMande uma palavra que rima com *'+p[0]+'*: $rimapalavra <palavra>'); return; }
  if(!palavra){ await responder(sock,chat,msg,'🎵 Rime com *'+e.palavra+'*: $rimapalavra <palavra>'); return; }
  const finalNorm=norm(e.final);
  if(palavra!==norm(e.palavra)&&palavra.endsWith(finalNorm)&&palavra.length>finalNorm.length){
    const eu=nomeDe(msg); e.pontos[eu]=(e.pontos[eu]||0)+1; const pts=e.pontos[eu];
    const p=sorteia(PALAVRAS); e.palavra=p[0]; e.final=p[1]; salvar(chat,e);
    await responder(sock,chat,msg,'🎉 *'+palavra+'* rima! +1 pra '+eu+' (total '+pts+')\nNova palavra: *'+p[0]+'*'); return; }
  await responder(sock,chat,msg,'❌ *'+palavra+'* não rima com '+e.palavra+'... tenta outra!');

 }};
