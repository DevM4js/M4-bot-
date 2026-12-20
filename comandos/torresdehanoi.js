// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="torresdehanoi";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"torresdehanoi",aliases:[],description:"Torre de Hanói com 3 discos",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  const mostrar=()=>['A','B','C'].map((p,i)=>p+': '+(e.pinos[i].length?e.pinos[i].map(d=>'▬'.repeat(d)).join(' '):'(vazio)')).join('\n');
  if(!e||arg==='novo'){ e={pinos:[[3,2,1],[],[]],movimentos:0}; salvar(chat,e);
    await responder(sock,chat,msg,'🗼 *TORRE DE HANÓI* (3 discos)\n'+mostrar()+'\nMova o disco do topo: $torresdehanoi A C\nRegra: disco maior nunca fica sobre menor. Objetivo: tudo no pino C!'); return; }
  const de='ABC'.indexOf((args[0]||'').toUpperCase()), para='ABC'.indexOf((args[1]||'').toUpperCase());
  if(de<0||para<0||de===para){ await responder(sock,chat,msg,'🗼 Use: $torresdehanoi A C\n'+mostrar()); return; }
  const disco=e.pinos[de][e.pinos[de].length-1];
  if(!disco){ await responder(sock,chat,msg,'Pino de origem vazio!'); return; }
  const topoDestino=e.pinos[para][e.pinos[para].length-1];
  if(topoDestino&&topoDestino<disco){ await responder(sock,chat,msg,'❌ Disco maior não pode ficar sobre o menor!'); return; }
  e.pinos[de].pop(); e.pinos[para].push(disco); e.movimentos++;
  if(e.pinos[2].length===3){ const m=e.movimentos; salvar(chat,null);
    await responder(sock,chat,msg,'🎉 *Torre completa em '+m+' movimentos!* (o mínimo é 7) Parabéns, '+nomeDe(msg)+'!'); return; }
  salvar(chat,e);
  await responder(sock,chat,msg,'🗼 Movimento '+e.movimentos+'\n'+mostrar());

 }};
