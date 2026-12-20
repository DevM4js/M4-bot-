// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="cobraseescadas";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"cobraseescadas",aliases:[],description:"Cobras e escadas: role e avance no tabuleiro",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const ESCADAS={4:14,9:21,20:28}; const COBRAS={17:7,24:16,29:10};
  let e=estado(chat)||{jogadores:{}}; const arg=norm(args[0]||'');
  if(arg==='novo'){ e={jogadores:{}}; salvar(chat,e); await responder(sock,chat,msg,'🐍 Tabuleiro zerado! Role com $cobraseescadas rolar'); return; }
  if(arg==='rolar'||!arg){ const id=quem(msg); const atual=e.jogadores[id]||{nome:nomeDe(msg),pos:0};
    const dado=1+Math.floor(Math.random()*6); atual.pos+=dado; let extra='';
    if(ESCADAS[atual.pos]){ extra='\n🪜 Escada! Subiu pra '+ESCADAS[atual.pos]; atual.pos=ESCADAS[atual.pos]; }
    if(COBRAS[atual.pos]){ extra='\n🐍 Cobra! Desceu pra '+COBRAS[atual.pos]; atual.pos=COBRAS[atual.pos]; }
    if(atual.pos>=30){ salvar(chat,null);
      await responder(sock,chat,msg,'🎲 '+nomeDe(msg)+' rolou '+dado+' e chegou ao fim! 🏆 *'+nomeDe(msg)+' venceu Cobras e Escadas!*'); return; }
    e.jogadores[id]=atual; salvar(chat,e);
    const placar=Object.values(e.jogadores).sort((a,b)=>b.pos-a.pos).map(j=>j.nome+': casa '+j.pos+'/30').join('\n');
    await responder(sock,chat,msg,'🎲 '+nomeDe(msg)+' rolou *'+dado+'* → casa '+atual.pos+extra+'\n\n'+placar); return; }
  await responder(sock,chat,msg,'🐍 Use: $cobraseescadas rolar • $cobraseescadas novo');

 }};
