// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="tribunalgrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"tribunalgrupo",aliases:[],description:"Tribunal do grupo: vote culpado ou inocente",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const CASOS=[
   {caso:'O réu comeu o último pedaço de pizza que estava guardado com nome na geladeira.',culpado:true},
   {caso:'O réu foi acusado de roncar no cinema, mas estava só dormindo de boca aberta.',culpado:false},
   {caso:'O réu disse "já tô chegando" ainda de pijama em casa.',culpado:true},
   {caso:'O réu foi acusado de trapacear no jogo, mas só teve sorte nos dados.',culpado:false},
   {caso:'O réu mandou áudio de 5 minutos pra responder "sim".',culpado:true},
   {caso:'O réu foi acusado de esquecer o aniversário, mas mandou mensagem à meia-noite.',culpado:false}];
  let e=estado(chat); const arg=norm(args[0]||'');
  if(!e||arg==='novo'){ const i=Math.floor(Math.random()*CASOS.length); e={caso:i,votos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'⚖️ *TRIBUNAL DO GRUPO*\n'+CASOS[i].caso+'\nVote: $tribunalgrupo culpado ou $tribunalgrupo inocente\n$tribunalgrupo veredito encerra'); return; }
  if(arg==='culpado'||arg==='inocente'){ e.votos[quem(msg)]=arg; salvar(chat,e);
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' registrado: *'+arg+'*'); return; }
  if(arg==='veredito'){ const c=Object.values(e.votos).filter(v=>v==='culpado').length;
    const i2=Object.values(e.votos).filter(v=>v==='inocente').length;
    const verdade=CASOS[e.caso].culpado?'culpado':'inocente'; salvar(chat,null);
    await responder(sock,chat,msg,'⚖️ *VEREDITO*\nCulpado: '+c+' voto(s) • Inocente: '+i2+' voto(s)\nA verdade dos fatos: o réu era *'+verdade+'*!'); return; }
  await responder(sock,chat,msg,'⚖️ '+CASOS[e.caso].caso+'\nVote: $tribunalgrupo culpado/inocente');

 }};
