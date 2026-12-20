// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="pokerduelo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"pokerduelo",aliases:[],description:"Duelo de pôquer: sua mão contra a do bot",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const valores=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
  const naipes=['♠️','♥️','♦️','♣️'];
  const baralho=[]; for(let v=0;v<13;v++)for(let n=0;n<4;n++)baralho.push({v,n});
  const embaralhado=embaralha(baralho);
  const maoA=embaralhado.slice(0,5), maoB=embaralhado.slice(5,10);
  const avaliar=mao=>{ const cont={}; mao.forEach(c=>cont[c.v]=(cont[c.v]||0)+1);
    const grupos=Object.values(cont).sort((a,b)=>b-a);
    const flush=mao.every(c=>c.n===mao[0].n);
    const vs=[...new Set(mao.map(c=>c.v))].sort((a,b)=>a-b);
    const seq=vs.length===5&&(vs[4]-vs[0]===4||vs.join(',')==='0,1,2,3,12');
    const maior=Math.max(...mao.map(c=>c.v));
    if(seq&&flush)return{forca:8,nome:'straight flush',maior};
    if(grupos[0]===4)return{forca:7,nome:'quadra',maior};
    if(grupos[0]===3&&grupos[1]===2)return{forca:6,nome:'full house',maior};
    if(flush)return{forca:5,nome:'flush',maior};
    if(seq)return{forca:4,nome:'sequência',maior};
    if(grupos[0]===3)return{forca:3,nome:'trinca',maior};
    if(grupos[0]===2&&grupos[1]===2)return{forca:2,nome:'dois pares',maior};
    if(grupos[0]===2)return{forca:1,nome:'um par',maior};
    return{forca:0,nome:'carta alta',maior}; };
  const mostrar=mao=>mao.map(c=>valores[c.v]+naipes[c.n]).join(' ');
  const a=avaliar(maoA), b=avaliar(maoB);
  const resultado=(a.forca>b.forca||(a.forca===b.forca&&a.maior>b.maior))?'🏆 *Você venceu!*':(b.forca>a.forca||(a.forca===b.forca&&b.maior>a.maior))?'🤖 *O bot venceu!*':'🤝 *Empate!*';
  await responder(sock,chat,msg,'🃏 *DUELO DE PÔQUER*\nSua mão: '+mostrar(maoA)+' ('+a.nome+')\nMão do bot: '+mostrar(maoB)+' ('+b.nome+')\n'+resultado);

 }};
