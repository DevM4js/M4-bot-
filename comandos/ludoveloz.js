// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="ludoveloz";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"ludoveloz",aliases:[],description:"Ludo veloz contra o bot: chegue a 20 primeiro",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(!e||arg==='novo'){ e={voce:0,bot:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🎲 *LUDO VELOZ*\nCorrida até a casa 20 contra o bot. Role: $ludoveloz rolar'); return; }
  if(arg==='rolar'||!arg){ const meu=1+Math.floor(Math.random()*6); e.voce+=meu;
    let msg='🎲 Você rolou *'+meu+'* → casa '+e.voce+'/20';
    if(e.voce>=20){ salvar(chat,null); await responder(sock,chat,msg,msg+'\n🏆 *Você venceu o Ludo Veloz!*'); return; }
    const dele=1+Math.floor(Math.random()*6); e.bot+=dele;
    msg+='\n🤖 Bot rolou *'+dele+'* → casa '+e.bot+'/20';
    if(e.bot>=20){ salvar(chat,null); await responder(sock,chat,msg,msg+'\n🤖 O bot venceu dessa vez! Revanche: $ludoveloz novo'); return; }
    salvar(chat,e); await responder(sock,chat,msg,msg); return; }
  await responder(sock,chat,msg,'🎲 Use: $ludoveloz rolar');

 }};
