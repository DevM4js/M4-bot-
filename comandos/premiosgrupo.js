// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="premiosgrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"premiosgrupo",aliases:[],description:"Roleta de prêmios configurável do grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{premios:[]}; const arg=norm(args[0]||'');
  if(arg==='add'){ const premio=args.slice(1).join(' ').trim();
    if(!premio){ await responder(sock,chat,msg,'Use: $premiosgrupo add um lanche grátis'); return; }
    e.premios.push(premio); salvar(chat,e);
    await responder(sock,chat,msg,'🎁 Prêmio adicionado: *'+premio+'* ('+e.premios.length+' na roleta)'); return; }
  if(arg==='lista'){ await responder(sock,chat,msg,'🎁 Prêmios da roleta:\n'+(e.premios.map((p,i)=>(i+1)+'. '+p).join('\n')||'nenhum ainda — $premiosgrupo add <prêmio>')); return; }
  if(arg==='limpar'){ salvar(chat,null); await responder(sock,chat,msg,'🎁 Roleta de prêmios limpa.'); return; }
  if(arg==='girar'||!arg){ if(!e.premios.length){ await responder(sock,chat,msg,'🎡 *ROLETA DE PRÊMIOS*\nAdicione prêmios: $premiosgrupo add <prêmio>\nDepois gire: $premiosgrupo girar'); return; }
    const premio=sorteia(e.premios);
    await responder(sock,chat,msg,'🎡 Girando a roleta de prêmios...\n🎉 *'+nomeDe(msg)+' ganhou: '+premio+'!*'); return; }
  await responder(sock,chat,msg,'🎡 Use: $premiosgrupo add <prêmio> • lista • girar • limpar');

 }};
