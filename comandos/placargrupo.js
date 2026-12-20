// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="placargrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"placargrupo",aliases:[],description:"Placar de pontos do grupo (dê pontos pra alguém)",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{pontos:{}}; const arg=norm(args[0]||'');
  if(arg==='zerar'){ salvar(chat,null); await responder(sock,chat,msg,'🏆 Placar zerado!'); return; }
  if(arg==='dar'){ const valor=parseInt(args[args.length-1]);
    const alvoTexto=args.slice(1,-1).join(' ').trim();
    if(!alvoTexto||isNaN(valor)){await responder(sock,chat,msg,'Use: $placargrupo dar <nome> <pontos>');return;}
    e.pontos[alvoTexto]=(e.pontos[alvoTexto]||0)+valor; salvar(chat,e);
    await responder(sock,chat,msg,'🏆 *'+alvoTexto+'* '+(valor>=0?'ganhou':'perdeu')+' '+Math.abs(valor)+' pts (total '+e.pontos[alvoTexto]+')'); return; }
  const linhas=Object.entries(e.pontos).sort((a,b)=>b[1]-a[1]).slice(0,15)
    .map((x,i)=>['🥇','🥈','🥉'][i]||((i+1)+'º')+' *'+x[0]+'* — '+x[1]+' pts');
  await responder(sock,chat,msg,'🏆 *PLACAR DO GRUPO*\n'+(linhas.join('\n')||'Ninguém pontuou ainda.')+'\n\nDê pontos: $placargrupo dar <nome> <pontos>');

 }};
