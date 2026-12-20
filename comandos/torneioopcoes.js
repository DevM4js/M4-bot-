// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="torneioopcoes";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"torneioopcoes",aliases:[],description:"Torneio mata-mata de opções com votação",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='criar'){ const ops=args.slice(1).join(' ').split(',').map(s=>s.trim()).filter(Boolean);
    if(ops.length<4||ops.length%2){ await responder(sock,chat,msg,'🏆 Use número par de opções (4, 6, 8...): $torneioopcoes criar pizza, sushi, hambúrguer, churrasco'); return; }
    e={fila:embaralha(ops),vencedores:[],votos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🏆 *TORNEIO* começou com '+ops.length+' opções!\nPrimeiro duelo: *'+e.fila[0]+'* 🆚 *'+e.fila[1]+'*\nVote: $torneioopcoes votar 1 ou 2 • $torneioopcoes fechar decide o duelo'); return; }
  if(!e){ await responder(sock,chat,msg,'🏆 Crie: $torneioopcoes criar opção1, opção2, opção3, opção4'); return; }
  if(arg==='votar'){ const n=parseInt(args[1]); if(n!==1&&n!==2){await responder(sock,chat,msg,'Vote 1 ou 2');return;}
    e.votos[quem(msg)]=n; salvar(chat,e);
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' em *'+e.fila[n-1]+'*!'); return; }
  if(arg==='fechar'){ const a=Object.values(e.votos).filter(v=>v===1).length, b=Object.values(e.votos).filter(v=>v===2).length;
    const vencedor=a>=b?e.fila[0]:e.fila[1]; e.vencedores.push(vencedor); e.fila=e.fila.slice(2); e.votos={};
    if(e.fila.length===0){ if(e.vencedores.length===1){ salvar(chat,null);
        await responder(sock,chat,msg,'🏆 *CAMPEÃO DO TORNEIO: '+vencedor+'!* 🎉'); return; }
      e.fila=e.vencedores; e.vencedores=[]; }
    salvar(chat,e);
    await responder(sock,chat,msg,'✅ *'+vencedor+'* avançou! ('+a+' x '+b+')\nPróximo duelo: *'+e.fila[0]+'* 🆚 *'+e.fila[1]+'*\nVote: $torneioopcoes votar 1 ou 2'); return; }
  await responder(sock,chat,msg,'🏆 Duelo atual: *'+e.fila[0]+'* 🆚 *'+e.fila[1]+'*\nVote: $torneioopcoes votar 1 ou 2 • $torneioopcoes fechar');

 }};
