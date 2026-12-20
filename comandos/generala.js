// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="generala";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"generala",aliases:[],description:"Generala/Yahtzee: 5 dados, rerole e pontue",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  const rolar=()=>Array.from({length:5},()=>1+Math.floor(Math.random()*6));
  const mostrar=d=>'🎲 '+d.map((v,i)=>(i+1)+':['+v+']').join(' ');
  if(!e||arg==='novo'){ e={dados:rolar(),rerolagens:2,pontos:0,rodada:1}; salvar(chat,e);
    await responder(sock,chat,msg,'🎲 *GENERALA* — rodada 1\n'+mostrar(e.dados)+'\nRerole dados: $generala rerolar 1 3 (posições)\nOu pontue: $generala pontuar'); return; }
  if(arg==='rerolar'){ if(e.rerolagens<=0){await responder(sock,chat,msg,'Sem rerolagens! Pontue com $generala pontuar');return;}
    const pos=args.slice(1).map(x=>parseInt(x)-1).filter(i=>i>=0&&i<5);
    if(!pos.length){await responder(sock,chat,msg,'Diga as posições: $generala rerolar 1 3');return;}
    pos.forEach(i=>e.dados[i]=1+Math.floor(Math.random()*6)); e.rerolagens--; salvar(chat,e);
    await responder(sock,chat,msg,mostrar(e.dados)+'\nRerolagens restantes: '+e.rerolagens+' • $generala pontuar quando estiver bom'); return; }
  if(arg==='pontuar'){ const cont={}; e.dados.forEach(d=>cont[d]=(cont[d]||0)+1);
    const vals=Object.values(cont).sort((a,b)=>b-a); const soma=e.dados.reduce((a,b)=>a+b,0);
    let bonus=0,rotulo='soma simples';
    if(vals[0]===5){bonus=50;rotulo='GENERALA! 🎉';}
    else if(vals[0]===4){bonus=40;rotulo='quadra!';}
    else if(vals[0]===3&&vals[1]===2){bonus=30;rotulo='full house!';}
    else if(vals[0]===3){bonus=20;rotulo='trinca!';}
    else if(vals[0]===2&&vals[1]===2){bonus=10;rotulo='dois pares';}
    const seq=[...new Set(e.dados)].sort().join('');
    if(seq==='12345'||seq==='23456'){bonus=Math.max(bonus,40);rotulo='sequência!';}
    e.pontos+=soma+bonus; const rodada=e.rodada;
    if(rodada>=5){ const total=e.pontos; salvar(chat,null);
      await responder(sock,chat,msg,'🎲 '+mostrar(e.dados)+'\n'+rotulo+' +'+(soma+bonus)+' pts\n🏆 *Fim de jogo! Total: '+total+' pts em 5 rodadas*'); return; }
    e.rodada++; e.dados=rolar(); e.rerolagens=2; salvar(chat,e);
    await responder(sock,chat,msg,'🎲 '+rotulo+' +'+(soma+bonus)+' pts (total '+e.pontos+')\nRodada '+e.rodada+': '+mostrar(e.dados)); return; }
  await responder(sock,chat,msg,'🎲 '+mostrar(e.dados)+'\n$generala rerolar 1 3 • $generala pontuar • $generala novo');

 }};
