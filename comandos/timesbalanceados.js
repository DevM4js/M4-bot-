// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="timesbalanceados";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"timesbalanceados",aliases:[],description:"Times equilibrados por nível (snake draft)",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const entradas=args.join(' ').split(',').map(s=>s.trim()).filter(Boolean);
  const jogadores=entradas.map(en=>{ const p=en.split(':'); return {nome:(p[0]||'').trim(),nivel:parseFloat(p[1])||5}; }).filter(j=>j.nome);
  if(jogadores.length<4){ await responder(sock,chat,msg,'⚖️ Use com nível de cada um: $timesbalanceados Ana:9, Bruno:7, Carla:8, Diego:5, Eva:6, Fabio:4'); return; }
  const ordenados=[...jogadores].sort((a,b)=>b.nivel-a.nivel);
  const timeA=[],timeB=[];
  ordenados.forEach((j,i)=>{ const rodada=Math.floor(i/2); const vezA=(rodada%2===0)?(i%2===0):(i%2===1); (vezA?timeA:timeB).push(j); });
  const soma=t=>t.reduce((a,j)=>a+j.nivel,0);
  await responder(sock,chat,msg,'⚖️ *TIMES BALANCEADOS*\n\n🔵 *Time A* (força '+soma(timeA)+')\n'+timeA.map(j=>'• '+j.nome+' ('+j.nivel+')').join('\n')+'\n\n🔴 *Time B* (força '+soma(timeB)+')\n'+timeB.map(j=>'• '+j.nome+' ('+j.nivel+')').join('\n'));

 }};
