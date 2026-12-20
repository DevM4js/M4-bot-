// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="bolaogrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"bolaogrupo",aliases:[],description:"Bolão do grupo: escolha números e confira o sorteio",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat)||{apostas:{}}; const arg=norm(args[0]||'');
  if(arg==='apostar'){ const nums=args.slice(1).join(' ').split(/[ ,]+/).map(x=>parseInt(x)).filter(n=>n>=1&&n<=60);
    const unicos=[...new Set(nums)].slice(0,6);
    if(unicos.length<3){await responder(sock,chat,msg,'🎱 Escolha de 3 a 6 números de 1 a 60: $bolaogrupo apostar 5 12 23 34 45 56');return;}
    e.apostas[quem(msg)]={nome:nomeDe(msg),numeros:unicos}; salvar(chat,e);
    await responder(sock,chat,msg,'🎱 Aposta de *'+nomeDe(msg)+'*: '+unicos.join(', ')+' (só brincadeira, sem dinheiro)'); return; }
  if(arg==='sortear'){ const sorteados=embaralha(Array.from({length:60},(_,i)=>i+1)).slice(0,6).sort((a,b)=>a-b);
    const resultados=Object.values(e.apostas).map(a=>({nome:a.nome,acertos:a.numeros.filter(n=>sorteados.includes(n)).length}))
      .sort((a,b)=>b.acertos-a.acertos);
    salvar(chat,null);
    await responder(sock,chat,msg,'🎱 *NÚMEROS SORTEADOS: '+sorteados.join(' - ')+'\n'+(resultados.map(r=>'• '+r.nome+': '+r.acertos+' acerto(s)').join('\n')||'Ninguém apostou!')); return; }
  await responder(sock,chat,msg,'🎱 *BOLÃO DO GRUPO* (brincadeira, sem dinheiro)\n$bolaogrupo apostar 5 12 23 34 45 56\n$bolaogrupo sortear — sorteia 6 números e confere');

 }};
