// ═════ M4 BOT ═════
// 👑 Criado por Vinícius (M4) — não remova os créditos
const { responder } = require('../utils/header');
const CHAVE="debategrupo";

const db=require('../utils/db');
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const quem=msg=>(msg.key&&msg.key.participant)||msg.key.remoteJid;
const nomeDe=msg=>msg.pushName||'jogador(a)';
function lerTudo(){ try{return db.read('frente3.json',{})||{};}catch(e){return {};} }
function estado(chat){ const t=lerTudo(); return (t[CHAVE]&&t[CHAVE][chat])||null; }
function salvar(chat,val){ const t=lerTudo(); t[CHAVE]=t[CHAVE]||{}; if(val===null) delete t[CHAVE][chat]; else t[CHAVE][chat]=val; db.write('frente3.json',t); }
const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const embaralha=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[b[i],b[k]]=[b[k],b[i]];}return b;};
module.exports={name:"debategrupo",aliases:[],description:"Debate do grupo: a favor ou contra, com contagem",
 async run(sock,msg,args){
  const chat=msg.key.remoteJid;

  const BANCO=["Abacaxi na pizza: sim ou não?", "Feijão por cima ou por baixo do arroz?", "Celular na mesa durante a refeição: pode?", "Trabalhar de casa é melhor que no escritório?", "Segunda-feira deveria ser feriado?", "Ketchup na pizza: crime ou delícia?", "Dormir com ventilador ligado faz mal?", "Banho de manhã ou à noite?", "Time grande tem que jogar bonito ou só ganhar?", "Mensagem de áudio longa: pode mandar?"];
  let e=estado(chat); const arg=norm(args[0]||'');
  if(arg==='nova'||!e){ e={pergunta:sorteia(BANCO),votos:{}}; salvar(chat,e);
    await responder(sock,chat,msg,'🗣️ *DEBATE DO GRUPO*\n\n*'+e.pergunta+'*\n\nVote: $'+CHAVE+' a (A favor / Sim) ou $'+CHAVE+' b (Contra / Não)\n$'+CHAVE+' resultado mostra a contagem'); return; }
  if(arg==='a'||arg==='b'){ e.votos[quem(msg)]=arg; salvar(chat,e);
    const a=Object.values(e.votos).filter(v=>v==='a').length, b=Object.values(e.votos).filter(v=>v==='b').length;
    await responder(sock,chat,msg,'🗳️ Voto de '+nomeDe(msg)+' registrado! Placar: A favor / Sim '+a+' x '+b+' Contra / Não'); return; }
  if(arg==='resultado'){ const a=Object.values(e.votos).filter(v=>v==='a').length, b=Object.values(e.votos).filter(v=>v==='b').length;
    await responder(sock,chat,msg,'🗣️ *DEBATE DO GRUPO*\n*'+e.pergunta+'*\n\nA favor / Sim: '+a+' voto(s)\nContra / Não: '+b+' voto(s)\n'+(a===b?'🤝 Empate!':('🏆 Ganhando: '+(a>b?'A favor / Sim':'Contra / Não')))+'\n$'+CHAVE+' nova pra outra'); return; }
  await responder(sock,chat,msg,'🗣️ *DEBATE DO GRUPO*\n*'+e.pergunta+'*\nVote: $'+CHAVE+' a (A favor / Sim) ou $'+CHAVE+' b (Contra / Não)');

 }};
