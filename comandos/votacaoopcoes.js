// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="votacaoopcoes";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"votacaoopcoes",aliases:[],description:"Votação com opções criada pelo grupo",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const partes=args.slice(1).join(' ').split('|').map(s=>s.trim()).filter(Boolean);
    if(partes.length<3){ await responder(sock,chat,msg,'🗳️ Use: $votacaoopcoes criar Pergunta? | opção1 | opção2 | opção3'); return; }
    e={pergunta:partes[0],opcoes:partes.slice(1),votos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🗳️ *'+e.pergunta+'*\n'+e.opcoes.map((o,i)=>(i+1)+'. '+o).join('\n')+'\nVote: $votacaoopcoes votar <número> • $votacaoopcoes resultado'); return; }
  if(!e){ await responder(sock,chat,msg,'🗳️ Nenhuma votação aberta. Crie: $votacaoopcoes criar Pergunta? | opção1 | opção2'); return; }
  if(arg==='votar'){ const n=parseInt(args[1])-1; if(!(n>=0&&n<e.opcoes.length)){await responder(sock,chat,msg,'Vote num número válido de 1 a '+e.opcoes.length);return;}
    e.votos[quem(msg)]=n; salvar(chat,e);
    await responder(sock,chat,msg,'🗳️ '+nomeDe(msg)+' votou em *'+e.opcoes[n]+'*!'); return; }
  if(arg==='resultado'){ const cont=e.opcoes.map((o,i)=>({o,c:Object.values(e.votos).filter(v=>v===i).length})).sort((a,b)=>b.c-a.c);
    await responder(sock,chat,msg,'🗳️ *'+e.pergunta+'*\n'+cont.map((x,i)=>(i===0?'🏆 ':'')+x.o+' — '+x.c+' voto(s)').join('\n')); return; }
  await responder(sock,chat,msg,'🗳️ *'+e.pergunta+'*\n'+e.opcoes.map((o,i)=>(i+1)+'. '+o).join('\n')+'\nVote: $votacaoopcoes votar <número>');

 }};
