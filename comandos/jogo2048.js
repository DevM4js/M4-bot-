// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="jogo2048";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"jogo2048",aliases:[],description:"2048 no grupo: deslize e junte os números",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  const mostrar=()=>e.grade.map(linha=>linha.map(n=>n?('['+n+']'):'[·]').join(' ')).join('\n');
  const novaPeca=()=>{ const vazias=[]; e.grade.forEach((linha,l)=>linha.forEach((n,c)=>{if(!n)vazias.push([l,c]);}));
    if(vazias.length){ const [l,c]=sorteia(vazias); e.grade[l][c]=Math.random()<0.9?2:4; } };
  if(!e||arg==='novo'){ e={grade:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],pontos:0}; novaPeca(); novaPeca(); salvar(chat,e);
    await responder(sock,chat,msg,'🔢 *2048*\n'+mostrar()+'\nDeslize: $jogo2048 esquerda/direita/cima/baixo'); return; }
  const dirs={esquerda:[0,-1],direita:[0,1],cima:[-1,0],baixo:[1,0]};
  if(!dirs[arg]){ await responder(sock,chat,msg,'🔢 '+mostrar()+'\nDeslize: $jogo2048 esquerda/direita/cima/baixo'); return; }
  const [dl,dc]=dirs[arg]; let mudou=false;
  const ordemL=dl===1?[3,2,1,0]:[0,1,2,3], ordemC=dc===1?[3,2,1,0]:[0,1,2,3];
  for(const l of ordemL) for(const c of ordemC){ if(!e.grade[l][c])continue;
    let nl=l,nc=c;
    while(true){ const tl=nl+dl,tc=nc+dc;
      if(tl<0||tl>3||tc<0||tc>3)break;
      if(e.grade[tl][tc]===0){ e.grade[tl][tc]=e.grade[nl][nc]; e.grade[nl][nc]=0; nl=tl; nc=tc; mudou=true; }
      else if(e.grade[tl][tc]===e.grade[nl][nc]){ e.grade[tl][tc]*=2; e.pontos+=e.grade[tl][tc]; e.grade[nl][nc]=0; mudou=true; break; }
      else break; } }
  if(!mudou){ await responder(sock,chat,msg,'🔢 Nada se moveu pra '+arg+'! Tenta outra direção.\n'+mostrar()); return; }
  novaPeca(); salvar(chat,e);
  const maior=Math.max(...e.grade.flat());
  await responder(sock,chat,msg,'🔢 *2048* — pontos: '+e.pontos+(maior>=2048?'\n🎉 *Você fez 2048!*':'')+'\n'+mostrar());

 }};
